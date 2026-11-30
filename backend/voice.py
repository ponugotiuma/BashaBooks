import re
from dataclasses import dataclass
from typing import Optional

from backend.database import get_connection


LANGUAGES = [
    {"code": "as-IN", "native": "অসমীয়া", "name": "Assamese", "speech": "unvalidated", "direction": "ltr"},
    {"code": "bn-IN", "native": "বাংলা", "name": "Bengali", "speech": "unvalidated", "direction": "ltr"},
    {"code": "brx-IN", "native": "बड़ो", "name": "Bodo", "speech": "unvalidated", "direction": "ltr"},
    {"code": "doi-IN", "native": "डोगरी", "name": "Dogri", "speech": "unvalidated", "direction": "ltr"},
    {"code": "gu-IN", "native": "ગુજરાતી", "name": "Gujarati", "speech": "unvalidated", "direction": "ltr"},
    {"code": "hi-IN", "native": "हिन्दी", "name": "Hindi", "speech": "unvalidated", "direction": "ltr"},
    {"code": "kn-IN", "native": "ಕನ್ನಡ", "name": "Kannada", "speech": "unvalidated", "direction": "ltr"},
    {"code": "ks-IN", "native": "کٲشُر", "name": "Kashmiri", "speech": "unvalidated", "direction": "rtl"},
    {"code": "kok-IN", "native": "कोंकणी", "name": "Konkani", "speech": "unvalidated", "direction": "ltr"},
    {"code": "mai-IN", "native": "मैथिली", "name": "Maithili", "speech": "unvalidated", "direction": "ltr"},
    {"code": "ml-IN", "native": "മലയാളം", "name": "Malayalam", "speech": "unvalidated", "direction": "ltr"},
    {"code": "mni-IN", "native": "মৈতৈলোন্", "name": "Manipuri (Meitei)", "speech": "unvalidated", "direction": "ltr"},
    {"code": "mr-IN", "native": "मराठी", "name": "Marathi", "speech": "unvalidated", "direction": "ltr"},
    {"code": "ne-IN", "native": "नेपाली", "name": "Nepali", "speech": "unvalidated", "direction": "ltr"},
    {"code": "or-IN", "native": "ଓଡ଼ିଆ", "name": "Odia", "speech": "unvalidated", "direction": "ltr"},
    {"code": "pa-IN", "native": "ਪੰਜਾਬੀ", "name": "Punjabi", "speech": "unvalidated", "direction": "ltr"},
    {"code": "sa-IN", "native": "संस्कृतम्", "name": "Sanskrit", "speech": "unvalidated", "direction": "ltr"},
    {"code": "sat-IN", "native": "ᱥᱟᱱᱛᱟᱲᱤ", "name": "Santali", "speech": "unvalidated", "direction": "ltr"},
    {"code": "sd-IN", "native": "سنڌي", "name": "Sindhi", "speech": "unvalidated", "direction": "rtl"},
    {"code": "ta-IN", "native": "தமிழ்", "name": "Tamil", "speech": "unvalidated", "direction": "ltr"},
    {"code": "te-IN", "native": "తెలుగు", "name": "Telugu", "speech": "unvalidated", "direction": "ltr"},
    {"code": "ur-IN", "native": "اردو", "name": "Urdu", "speech": "unvalidated", "direction": "rtl"},
]


INTENT_MARKERS = {
    "add_stock": (
        "add stock", "restock", "stock add", "माल भर", "स्टॉक में",
        "स्टॉक जोड़", "ஸ்டாக் சேர", "స్టాక్ జోడ",
    ),
    "record_sale": (
        "sell", "sold", "sale", "bech", "ammanu", "बेच", "विक्री", "விற்",
        "అమ్మ", "అమ్ము", "বিক্রি", "મેર", "விற்க", "बेचे",
    ),
    "record_expense": (
        "expense", "spent", "bill", "kharcha", "खर्च", "ఖర్చ",
        "খরচ", "ખર્ચ", "செலவு", "खर्च",
    ),
    "query_stock": (
        "stock", "inventory", "available", "remaining", "माल",
        "స్టాక్", "మిగిల", "স্টক", "கையிருப்பு", "उपलब्ध",
    ),
}


def normalize_text(text: str) -> str:
    text = text.lower().strip()
    translation = str.maketrans(
        "०१२३४५६७८९۰۱۲۳۴۵۶۷۸۹",
        "01234567890123456789",
    )
    text = text.translate(translation)
    text = re.sub(r"[,\u0964]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text


@dataclass
class InterpretedCommand:
    intent: Optional[str]
    product_id: Optional[int]
    product_name: Optional[str]
    quantity: Optional[int]
    amount: Optional[float]
    amount_mismatch: bool
    currency: str
    requires_confirmation: bool
    uncertain: bool
    normalized_text: str

    def to_dict(self):
        return {
            "intent": self.intent,
            "product_id": self.product_id,
            "product_name": self.product_name,
            "quantity": self.quantity,
            "amount": self.amount,
            "amount_mismatch": self.amount_mismatch,
            "currency": self.currency,
            "requires_confirmation": self.requires_confirmation,
            "uncertain": self.uncertain,
            "normalized_text": self.normalized_text,
        }


def interpret_command(text: str) -> InterpretedCommand:
    normalized = normalize_text(text)

    intent = None
    for candidate, markers in INTENT_MARKERS.items():
        if any(marker in normalized for marker in markers):
            intent = candidate
            break

    numbers = [int(value) for value in re.findall(r"(?<!\d)\d+(?:\.\d+)?", normalized)]
    quantity = numbers[0] if numbers else None

    amount = None
    amount_match = re.search(
        r"(?:rupees?|rs\.?|inr|₹)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:rupees?|rs\.?|inr|₹)",
        normalized,
    )
    if amount_match:
        amount = float(amount_match.group(1) or amount_match.group(2))
    elif len(numbers) > 1:
        amount = float(numbers[-1])

    product_id = None
    product_name = None
    selling_price = None
    if intent in ("record_sale", "query_stock", "add_stock"):
        connection = get_connection()
        try:
            products = connection.execute(
                "SELECT id, name, selling_price FROM products ORDER BY name"
            ).fetchall()
            product_match = next(
                (p for p in products if normalize_text(p["name"]) in normalized),
                None,
            )
            if product_match:
                product_id = product_match["id"]
                product_name = product_match["name"]
                selling_price = product_match["selling_price"]
        finally:
            connection.close()

    amount_mismatch = False
    if intent == "record_sale" and selling_price is not None and quantity is not None:
        expected_amount = float(selling_price) * quantity
        if amount is None:
            amount = expected_amount
        else:
            amount_mismatch = abs(amount - expected_amount) > 0.01

    uncertain = (
        intent is None
        or (intent in ("record_sale", "add_stock") and (product_id is None or quantity is None))
        or (intent == "record_expense" and amount is None)
        or amount_mismatch
    )

    return InterpretedCommand(
        intent=intent,
        product_id=product_id,
        product_name=product_name,
        quantity=quantity,
        amount=amount,
        amount_mismatch=amount_mismatch,
        currency="INR",
        requires_confirmation=True,
        uncertain=uncertain,
        normalized_text=normalized,
    )
