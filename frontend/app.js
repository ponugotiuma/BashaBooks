
const API = "";

// =====================================
// LOCALIZATION AND LANGUAGE ARCHITECTURE
// =====================================

const localization = {
    "en-IN": {
        pageTitle: "Dashboard",
        ui: {
            "Auto follows your browser language preference; it does not detect spoken language.": "Auto follows your browser language preference; it does not detect spoken language.",
            "The spoken total does not match the catalog price. No transaction was saved.": "The spoken total does not match the catalog price. No transaction was saved."
        },
        voiceTitle: "Voice Assistant",
        voicePrivacy: "Browser speech recognition may process audio externally. Review every transaction before saving.",
        start: "Start speaking",
        listening: "Listening...",
        review: "Review",
        stop: "Stop",
        typedPlaceholder: "Example: Sell 5 rice packets for 250 rupees"
    },
    "hi-IN": {
        pageTitle: "डैशबोर्ड",
        voiceTitle: "वॉइस असिस्टेंट",
        voicePrivacy: "ब्राउज़र की स्पीच पहचान ऑडियो को बाहरी रूप से प्रोसेस कर सकती है। सेव करने से पहले हर लेनदेन जांचें।",
        start: "बोलना शुरू करें",
        listening: "सुन रहा है...",
        review: "जांचें",
        stop: "रोकें",
        typedPlaceholder: "उदाहरण: 5 rice packets 250 रुपये में बेचें"
    },
    "te-IN": {
        pageTitle: "డాష్‌బోర్డ్",
        voiceTitle: "వాయిస్ అసిస్టెంట్",
        voicePrivacy: "బ్రౌజర్ స్పీచ్ గుర్తింపు ఆడియోను బాహ్యంగా ప్రాసెస్ చేయవచ్చు. సేవ్ చేయడానికి ముందు ప్రతి లావాదేవీని పరీక్షించండి.",
        start: "మాటలాడటం ప్రారంభించండి",
        listening: "వింటోంది...",
        review: "సమీక్షించండి",
        stop: "ఆపండి",
        typedPlaceholder: "ఉదాహరణ: 5 rice packets 250 rupeesకి అమ్మండి",
        ui: {
            "Your business.Your language.Just speak.": "మీ వ్యాపారం. మీ భాష. మాట్లాడండి.",
            "Auto follows your browser language preference; it does not detect spoken language.": "ఆటో మీ బ్రౌజర్ భాషా ప్రాధాన్యతను ఉపయోగిస్తుంది; మాట్లాడే భాషను గుర్తించదు.",
            "The spoken total does not match the catalog price. No transaction was saved.": "మీరు చెప్పిన మొత్తం ధరల జాబితాలోని ధరతో సరిపోలలేదు. లావాదేవీ నమోదు కాలేదు.",
            "Backend connection": "బ్యాకెండ్ కనెక్షన్",
            "Checking...": "తనిఖీ చేస్తోంది...",
            "Manage your shop, simply and smartly.": "మీ దుకాణాన్ని సులభంగా, తెలివిగా నిర్వహించండి.",
            "Shop Owner": "దుకాణ యజమాని",
            "BHASHABOOKS ASSISTANT": "భాషాబుక్స్ సహాయకుడు",
            "Your business.": "మీ వ్యాపారం.",
            "Your language. Just speak.": "మీ భాష. మాట్లాడండి.",
            "Manage your daily shop activities from one place.": "మీ దుకాణం రోజువారీ పనులను ఒకే చోట నిర్వహించండి.",
            "Or type a command": "లేదా ఆదేశాన్ని టైప్ చేయండి",
            "Language Support Matrix": "భాషా మద్దతు వివరాలు",
            "Transparent browser speech status — unvalidated does not mean tested.": "బ్రౌజర్ స్పీచ్ స్థితి: ఇంకా ధృవీకరించలేదు అంటే పరీక్షించలేదు.",
            "Total Products": "మొత్తం ఉత్పత్తులు",
            "Products in inventory": "జాబితాలోని ఉత్పత్తులు",
            "Stock Units": "స్టాక్ యూనిట్లు",
            "Stock": "స్టాక్",
            "Available units": "అందుబాటులో ఉన్న యూనిట్లు",
            "Customers": "వినియోగదారులు",
            "Registered customers": "నమోదైన వినియోగదారులు",
            "Transactions": "లావాదేవీలు",
            "Recorded activities": "నమోదైన కార్యకలాపాలు",
            "Recent Inventory": "ఇటీవలి స్టాక్",
            "Your currently registered products": "ప్రస్తుతం నమోదైన మీ ఉత్పత్తులు",
            "View inventory →": "స్టాక్ చూడండి →",
            "Product": "ఉత్పత్తి",
            "Quantity": "పరిమాణం",
            "Purchase Price": "కొనుగోలు ధర",
            "Selling Price": "అమ్మకపు ధర",
            "Loading products...": "ఉత్పత్తులు లోడ్ అవుతున్నాయి...",
            "Recent Transactions": "ఇటీవలి లావాదేవీలు",
            "Your latest recorded business activities": "మీ ఇటీవల నమోదైన వ్యాపార కార్యకలాపాలు",
            "↻ Refresh": "↻ రిఫ్రెష్",
            "Type": "రకం",
            "Description": "వివరణ",
            "Amount": "మొత్తం",
            "Payment": "చెల్లింపు",
            "Date": "తేదీ",
            "Loading transactions...": "లావాదేవీలు లోడ్ అవుతున్నాయి...",
            "Add a Product": "ఉత్పత్తిని జోడించండి",
            "Register products available in your shop.": "మీ దుకాణంలో ఉన్న ఉత్పత్తులను నమోదు చేయండి.",
            "Product name": "ఉత్పత్తి పేరు",
            "e.g. Rice": "ఉదా: బియ్యం",
            "e.g. Electricity bill": "ఉదా: విద్యుత్ బిల్లు",
            "e.g. Ramesh": "ఉదా: రమేష్",
            "packets": "ప్యాకెట్లు",
            "Unit": "యూనిట్",
            "Purchase price (₹)": "కొనుగోలు ధర (₹)",
            "Selling price (₹)": "అమ్మకపు ధర (₹)",
            "+ Add Product": "+ ఉత్పత్తిని జోడించండి",
            "All Products": "అన్ని ఉత్పత్తులు",
            "Live data from your BhashaBooks database.": "మీ భాషాబుక్స్ డేటాబేస్‌లోని తాజా వివరాలు.",
            "ID": "ఐడి",
            "Loading...": "లోడ్ అవుతోంది...",
            "Record a Sale": "అమ్మకాన్ని నమోదు చేయండి",
            "Record products sold to customers.": "వినియోగదారులకు అమ్మిన ఉత్పత్తులను నమోదు చేయండి.",
            "🧾 Sales Counter": "🧾 అమ్మకాల కౌంటర్",
            "Select Product": "ఉత్పత్తిని ఎంచుకోండి",
            "Loading products...": "ఉత్పత్తులు లోడ్ అవుతున్నాయి...",
            "Quantity Sold": "అమ్మిన పరిమాణం",
            "Enter quantity": "పరిమాణం నమోదు చేయండి",
            "Payment Method": "చెల్లింపు విధానం",
            "+ Record Sale": "+ అమ్మకాన్ని నమోదు చేయండి",
            "How Sales Work": "అమ్మకాలు ఎలా పనిచేస్తాయి",
            "When a sale is recorded, BhashaBooks automatically calculates the amount and updates the available stock.": "అమ్మకాన్ని నమోదు చేసినప్పుడు, భాషాబుక్స్ మొత్తం లెక్కించి అందుబాటులో ఉన్న స్టాక్‌ను నవీకరిస్తుంది.",
            "Record an Expense": "ఖర్చును నమోదు చేయండి",
            "Track money spent by your business.": "మీ వ్యాపార ఖర్చులను నమోదు చేయండి.",
            "💸 Expense Tracker": "💸 ఖర్చుల ట్రాకర్",
            "Expense Description": "ఖర్చు వివరణ",
            "e.g. Electricity bill": "ఉదా: విద్యుత్ బిల్లు",
            "Amount (₹)": "మొత్తం (₹)",
            "e.g. 1500": "ఉదా: 1500",
            "+ Record Expense": "+ ఖర్చును నమోదు చేయండి",
            "Expense History": "ఖర్చుల చరిత్ర",
            "Previously recorded business expenses.": "గతంలో నమోదైన వ్యాపార ఖర్చులు.",
            "Loading expenses...": "ఖర్చులు లోడ్ అవుతున్నాయి...",
            "Register a Customer": "వినియోగదారుని నమోదు చేయండి",
            "Add customers who purchase from your shop.": "మీ దుకాణంలో కొనుగోలు చేసే వినియోగదారులను జోడించండి.",
            "👥 Customer Manager": "👥 వినియోగదారుల నిర్వహణ",
            "Customer Name": "వినియోగదారుని పేరు",
            "e.g. Ramesh": "ఉదా: రమేష్",
            "Phone Number": "ఫోన్ నంబర్",
            "Optional": "ఐచ్ఛికం",
            "+ Register Customer": "+ వినియోగదారుని నమోదు చేయండి",
            "Record Customer Credit": "వినియోగదారుని బాకీ నమోదు",
            "Record an amount owed by an existing customer.": "ఇప్పటికే ఉన్న వినియోగదారుని బాకీ మొత్తాన్ని నమోదు చేయండి.",
            "Select Customer": "వినియోగదారుని ఎంచుకోండి",
            "Credit Amount (₹)": "బాకీ మొత్తం (₹)",
            "e.g. 800": "ఉదా: 800",
            "+ Add Credit": "+ బాకీ జోడించండి",
            "Customer Directory": "వినియోగదారుల జాబితా",
            "View registered customers and outstanding balances.": "నమోదైన వినియోగదారులు, చెల్లించాల్సిన బాకీలను చూడండి.",
            "Customer": "వినియోగదారు",
            "Phone": "ఫోన్",
            "Outstanding Credit": "చెల్లించాల్సిన బాకీ",
            "Loading customers...": "వినియోగదారులు లోడ్ అవుతున్నారు...",
            "BhashaBooks © 2026 · Built for Indian small businesses.": "భాషాబుక్స్ © 2026 · భారతీయ చిన్న వ్యాపారాల కోసం.",
            "Search language": "భాషను వెతకండి",
            "Choose language": "భాషను ఎంచుకోండి",
            "UNVALIDATED": "ధృవీకరించలేదు",
            "UNAVAILABLE": "అందుబాటులో లేదు",
            "TESTED": "పరీక్షించబడింది",
            "Connected": "కనెక్ట్ అయింది",
            "Disconnected": "కనెక్షన్ లేదు",
            "Refreshing...": "రిఫ్రెష్ చేస్తోంది...",
            "Recording Sale...": "అమ్మకాన్ని నమోదు చేస్తోంది...",
            "Unable to load transaction history.": "లావాదేవీల చరిత్రను లోడ్ చేయలేకపోయాం.",
            "No products registered yet.": "ఇంకా ఉత్పత్తులు నమోదు కాలేదు.",
            "Unable to load inventory.": "స్టాక్‌ను లోడ్ చేయలేకపోయాం.",
            "No transactions recorded yet.": "ఇంకా లావాదేవీలు నమోదు కాలేదు.",
            "Unable to load transaction history.": "లావాదేవీల చరిత్రను లోడ్ చేయలేకపోయాం.",
            "No expenses recorded yet.": "ఇంకా ఖర్చులు నమోదు కాలేదు.",
            "Unable to load expenses.": "ఖర్చులను లోడ్ చేయలేకపోయాం.",
            "No customers registered yet.": "ఇంకా వినియోగదారులు నమోదు కాలేదు.",
            "Unable to load customers.": "వినియోగదారులను లోడ్ చేయలేకపోయాం.",
            "No stock available": "స్టాక్ అందుబాటులో లేదు",
            "Choose a product": "ఉత్పత్తిని ఎంచుకోండి",
            "Choose a customer": "వినియోగదారుని ఎంచుకోండి",
            "Cash": "నగదు",
            "CASH": "నగదు",
            "UPI": "యూపీఐ",
            "Card": "కార్డు",
            "CARD": "కార్డు",
            "SALE": "అమ్మకం",
            "EXPENSE": "ఖర్చు",
            "Sale": "అమ్మకం",
            "Expense": "ఖర్చు",
            "CREDIT": "బాకీ",
            "CREDIT RECEIVED": "బాకీ చెల్లింపు",
            "Unable to load products": "ఉత్పత్తులను లోడ్ చేయలేకపోయాం",
            "Please enter all required details.": "అవసరమైన వివరాలన్నీ నమోదు చేయండి.",
            "Adding...": "జోడిస్తోంది...",
            "Product added successfully!": "ఉత్పత్తి విజయవంతంగా జోడించబడింది!",
            "Please select a product and valid quantity.": "ఉత్పత్తిని ఎంచుకుని సరైన పరిమాణం నమోదు చేయండి.",
            "Recording Sale...": "అమ్మకాన్ని నమోదు చేస్తోంది...",
            "Sale recorded successfully! Inventory has been updated.": "అమ్మకం నమోదు అయింది. స్టాక్ నవీకరించబడింది.",
            "Enter a valid description and amount.": "సరైన వివరణ మరియు మొత్తాన్ని నమోదు చేయండి.",
            "Saving...": "సేవ్ చేస్తోంది...",
            "Expense recorded successfully!": "ఖర్చు విజయవంతంగా నమోదు అయింది!",
            "Registering...": "నమోదు చేస్తోంది...",
            "Customer registered successfully!": "వినియోగదారు విజయవంతంగా నమోదు అయ్యారు!",
            "Select a customer and enter a valid amount.": "వినియోగదారుని ఎంచుకుని సరైన మొత్తాన్ని నమోదు చేయండి.",
            "Customer credit recorded successfully!": "వినియోగదారుని బాకీ విజయవంతంగా నమోదు అయింది!",
            "Reviewing command...": "ఆదేశాన్ని పరిశీలిస్తోంది...",
            "Uncertain command": "ఆదేశం స్పష్టంగా లేదు",
            "No transaction was saved. Please correct the command or use the forms.": "లావాదేవీ సేవ్ కాలేదు. ఆదేశాన్ని సరిచేయండి లేదా ఫారమ్ ఉపయోగించండి.",
            "Review before saving": "సేవ్ చేసే ముందు సమీక్షించండి",
            "Intent:": "ఉద్దేశ్యం:",
            "Product:": "ఉత్పత్తి:",
            "Quantity:": "పరిమాణం:",
            "Amount:": "మొత్తం:",
            "Confirm Sale": "అమ్మకాన్ని నిర్ధారించండి",
            "Cancel": "రద్దు చేయండి",
            "Sale recorded.": "అమ్మకం నమోదు అయింది.",
            "Inventory and transactions have been updated.": "స్టాక్ మరియు లావాదేవీలు నవీకరించబడ్డాయి.",
            "Sale not saved.": "అమ్మకం సేవ్ కాలేదు.",
            "Unable to review command.": "ఆదేశాన్ని సమీక్షించలేకపోయాం.",
            "Voice unavailable": "వాయిస్ అందుబాటులో లేదు",
            "Speech recognition is not available in this browser. Please use typed input.": "ఈ బ్రౌజర్‌లో స్పీచ్ గుర్తింపు లేదు. దయచేసి టైప్ చేసి నమోదు చేయండి.",
            "Product already exists. Use a different name.": "ఈ ఉత్పత్తి ఇప్పటికే ఉంది. వేరే పేరును ఉపయోగించండి.",
            "Product not found.": "ఉత్పత్తి కనబడలేదు.",
            "Do not repeat a product in one sale.": "ఒకే అమ్మకంలో ఒకే ఉత్పత్తిని మళ్లీ చేర్చవద్దు.",
            "Customer not found.": "వినియోగదారు కనబడలేదు.",
            "Payment exceeds the outstanding credit balance.": "చెల్లింపు మొత్తం బాకీ మొత్తాన్ని మించిపోయింది."
        }
    }
};

const nativeNavigation = {
    "as-IN": ["ডেশবোৰ্ড", "মজুদ", "বিক্ৰী", "খৰচ", "গ্ৰাহক"],
    "bn-IN": ["ড্যাশবোর্ড", "মজুত", "বিক্রয়", "খরচ", "গ্রাহক"],
    "brx-IN": ["डैशबर्ड", "सामान", "बिक्री", "खर्च", "ग्राहक"],
    "doi-IN": ["डैशबोर्ड", "माल", "बिक्री", "खर्च", "ग्राहक"],
    "gu-IN": ["ડેશબોર્ડ", "જંગહ", "વેચાણ", "ખર્ચ", "ગ્રાહકો"],
    "hi-IN": ["डैशबोर्ड", "माल", "बिक्री", "खर्च", "ग्राहक"],
    "kn-IN": ["ಡ್ಯಾಶ್ಬೋರ್ಡ್", "ಸರಕು", "ಮಾರಾಟ", "ವೆಚ್ಚ", "ಗ್ರಾಹಕರು"],
    "ks-IN": ["ڈیشبورڈ", "سامان", "فر وخت", "خرچ", "گاہک"],
    "kok-IN": ["डॅशबोर्ड", "साठो", "विक्री", "खर्च", "ग्राहक"],
    "mai-IN": ["डैशबोर्ड", "भंडार", "बिक्री", "खर्च", "ग्राहक"],
    "ml-IN": ["ഡാഷ്ബോർഡ്", "ഇന്വെന്ററി", "വിൽപ്പന", "ചിലവ്", "വിജ്ഞര"],
    "mni-IN": ["ডেশবোর্ড", "মজুদ", "ৱিক্রি", "খরচ", "খুদিমচ"],
    "mr-IN": ["डॅशबोर्ड", "साठा", "विक्री", "खर्च", "ग्राहक"],
    "ne-IN": ["ड्यासबोर्ड", "भण्डार", "बिक्री", "खर्च", "ग्राहक"],
    "or-IN": ["ଡ୍ୟାସବୋର୍ଡ", "ମାଲ", "ବିକ୍ରି", "ଖର୍ଚ୍ଚ", "ଗ୍ରାହକ"],
    "pa-IN": ["ਡੈਸ਼ਬੋਰਡ", "ਸਟਾਕ", "ਵਿਕਰੀ", "ਖਰਚ", "ਗਾਹਕ"],
    "sa-IN": ["सूचकफलकम्", "भाण्डागारः", "विक्रयः", "व्ययः", "ग्राहकाः"],
    "sat-IN": ["ᱰᱮᱥᱵᱚᱨᱰ", "ᱟᱹᱜᱩᱫ", "ᱟᱹᱠᱷᱤᱱ", "ᱠᱷᱚᱨᱪ", "ᱜᱚᱲᱚ"],
    "sd-IN": ["ڊيش بورڊ", "اسٽاک", "وڪري", "خرچ", "گراهڪ"],
    "ta-IN": ["முகப்பு", "பொருட்கள்", "விற்பனை", "செலவு", "வாடிக்கையாளர்"],
    "te-IN": ["డాష్‌బోర్డ్", "స్టాక్", "అమ్మకాలు", "ఖర్చులు", "గ్రాహకులు"],
    "ur-IN": ["ڈیش بورڈ", "اسٹاک", "فروخت", "خرچ", "گاہک"],
    "en-IN": ["Dashboard", "Inventory", "Sales", "Expenses", "Customers"]
};

let languages = [];
let languagePreference = localStorage.getItem("bhashabooks.language") || "auto";
let selectedLanguage = languagePreference === "auto"
    ? detectBrowserLanguage()
    : languagePreference;
const originalTextNodes = new WeakMap();

function detectBrowserLanguage() {
    const localeToCode = {
        as: "as-IN", bn: "bn-IN", brx: "brx-IN", doi: "doi-IN",
        gu: "gu-IN", hi: "hi-IN", kn: "kn-IN", ks: "ks-IN",
        kok: "kok-IN", mai: "mai-IN", ml: "ml-IN", mni: "mni-IN",
        mr: "mr-IN", ne: "ne-IN", or: "or-IN", pa: "pa-IN",
        sa: "sa-IN", sat: "sat-IN", sd: "sd-IN", ta: "ta-IN",
        te: "te-IN", ur: "ur-IN", en: "en-IN"
    };

    const preferredLocales = navigator.languages?.length
        ? navigator.languages
        : [navigator.language];
    for (const locale of preferredLocales) {
        const normalized = String(locale || "").toLowerCase().replace("_", "-");
        const exact = Object.keys(localeToCode).find(key => normalized === `${key}-in`);
        const base = normalized.split("-")[0];
        const code = localeToCode[exact || base];
        if (code) return code;
    }

    return "en-IN";
}

function uiText(value) {
    const strings = localization[selectedLanguage] || localization["en-IN"];
    const resource = window.BHASHABOOKS_LOCALES?.[selectedLanguage];
    if (resource?.ui?.[value]) return resource.ui[value];
    if (strings.ui && strings.ui[value]) return strings.ui[value];
    const insufficientStock = /^Insufficient stock for (.+)\.$/.exec(value);
    if (selectedLanguage === "te-IN" && insufficientStock) {
        return `${insufficientStock[1]} ఉత్పత్తికి సరిపడా స్టాక్ లేదు.`;
    }
    return value;
}

function formatCurrency(value) {
    return new Intl.NumberFormat(selectedLanguage, {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(Number(value) || 0);
}

async function loadLanguages() {
    try {
        const response = await fetch(`${API}/api/languages`);
        if (!response.ok) throw new Error("Language registry unavailable");
        languages = await response.json();
    } catch (error) {
        languages = [
            { code: "hi-IN", native: "हिन्दी", name: "Hindi", speech: "unvalidated" },
            { code: "en-IN", native: "English", name: "English", speech: "unvalidated" }
        ];
        console.error(error);
    }

    renderLanguageList();
    selectLanguage(languagePreference, false);
}

function renderLanguageList(filter = "") {
    const list = document.getElementById("languageList");
    if (!list) return;

    const query = filter.toLowerCase();
    const filtered = languages.filter(language =>
        language.name.toLowerCase().includes(query) ||
        language.native.toLowerCase().includes(query) ||
        language.code.toLowerCase().includes(query)
    );

    list.innerHTML = filtered.map(language => `
        <button class="language-option ${language.code === languagePreference ? "selected" : ""}"
            type="button" data-language="${escapeHTML(language.code)}">
            <span>
                <strong>${escapeHTML(language.native)}</strong>
                <small>${escapeHTML(language.name)} · ${escapeHTML(language.code)}</small>
            </span>
            ${language.code === "auto" ? "" : `
                <span class="support-status ${escapeHTML(language.speech)}">
                    ${uiText(language.speech === "tested" ? "TESTED" : language.speech === "unvalidated" ? "UNVALIDATED" : "UNAVAILABLE")}
                </span>
            `}
        </button>
    `).join("");

    list.querySelectorAll("[data-language]").forEach(button => {
        button.addEventListener("click", () => {
            selectLanguage(button.dataset.language, true);
        });
    });
}

function renderLanguageMatrix() {
    const matrix = document.getElementById("languageMatrix");
    if (!matrix) return;

    matrix.innerHTML = languages
        .filter(language => language.code !== "auto")
        .map(language => `
            <div class="language-matrix-item">
                <span>
                    <strong>${escapeHTML(language.native)}</strong>
                    <small>${escapeHTML(language.name)} · ${escapeHTML(language.code)}</small>
                </span>
                <span class="support-status ${escapeHTML(language.speech)}">
                    ${uiText(language.speech === "tested" ? "TESTED" : language.speech === "unvalidated" ? "UNVALIDATED" : "UNAVAILABLE")}
                </span>
            </div>
        `).join("");
}

function selectLanguage(code, persist) {
    languagePreference = code;
    if (code === "auto") code = detectBrowserLanguage();

    const language = languages.find(item => item.code === code) ||
        languages.find(item => item.code === "hi-IN") ||
        { code: "hi-IN", native: "हिन्दी", name: "Hindi", speech: "unvalidated" };

    selectedLanguage = language.code;
    if (persist) localStorage.setItem("bhashabooks.language", languagePreference);

    document.getElementById("languageNative").textContent = language.native;
    document.getElementById("languageName").textContent =
        languagePreference === "auto" ? `Auto · ${language.name}` : language.name;
    document.getElementById("autoLanguageNote").classList.toggle(
        "hidden",
        languagePreference !== "auto"
    );
    document.getElementById("languagePopover").classList.add("hidden");
    document.documentElement.lang = selectedLanguage.slice(0, 2);
    document.documentElement.dir =
        window.BHASHABOOKS_LOCALES?.[selectedLanguage]?.textDirection ||
        (["ur-IN", "ks-IN", "sd-IN"].includes(selectedLanguage) ? "rtl" : "ltr");

    applyLocalization();
    renderLanguageList();
    renderLanguageMatrix();
}

function applyLocalization() {
    const baseStrings = localization["en-IN"];
    const languageStrings = localization[selectedLanguage] || {};
    const resource = window.BHASHABOOKS_LOCALES?.[selectedLanguage];
    const ui = { ...(languageStrings.ui || {}), ...(resource?.ui || {}) };
    const strings = { ...baseStrings, ...languageStrings, ui };
    const translate = value => ui[value] || value;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        if (!originalTextNodes.has(node)) {
            originalTextNodes.set(node, node.nodeValue);
        }
        const original = originalTextNodes.get(node);
        const value = original.trim().replace(/\s+/g, " ");
        if (!value) continue;
        const translated = translate(value);
        if (translated !== value) {
            const leading = original.match(/^\s*/)[0];
            const trailing = original.match(/\s*$/)[0];
            node.nodeValue = `${leading}${translated}${trailing}`;
        } else if (node.nodeValue.trim() !== value) {
            node.nodeValue = original;
        }
    }

    document.querySelectorAll("[placeholder], [aria-label]").forEach(element => {
        if (element.hasAttribute("placeholder")) {
            const original = element.dataset.originalPlaceholder || element.placeholder;
            element.dataset.originalPlaceholder = original;
            element.placeholder = translate(original);
        }
        if (element.hasAttribute("aria-label")) {
            const original = element.dataset.originalAriaLabel || element.getAttribute("aria-label");
            element.dataset.originalAriaLabel = original;
            element.setAttribute("aria-label", translate(original));
        }
    });

    const unitInput = document.getElementById("productUnit");
    if (unitInput) {
        unitInput.dataset.originalValue = unitInput.dataset.originalValue || unitInput.value;
        unitInput.value = translate(unitInput.dataset.originalValue);
    }

    document.getElementById("voiceTitle").textContent =
        ui["Voice Assistant"] || strings.voiceTitle;
    document.getElementById("voicePrivacy").textContent =
        ui["Browser speech recognition may process audio externally. Review every transaction before saving."] ||
        strings.voicePrivacy;
    updateVoiceButton();
    document.getElementById("voiceReviewButton").textContent =
        ui.Review || strings.review;
    document.getElementById("voiceText").placeholder =
        ui["Example: Sell 5 rice packets for 250 rupees"] || strings.typedPlaceholder;

    const nativeLabels = resource?.nav ||
        nativeNavigation[selectedLanguage] ||
        nativeNavigation["en-IN"];
    document.querySelectorAll(".nav-item").forEach((button, index) => {
        button.textContent = nativeLabels[index] || button.textContent;
    });

    const activeSection = document.querySelector(".page-section:not(.hidden)");
    if (activeSection) {
        const sectionIndex = ["dashboard", "inventory", "sales", "expenses", "customers"]
            .indexOf(activeSection.id);
        document.getElementById("pageTitle").textContent =
            sectionIndex >= 0 ? nativeLabels[sectionIndex] : "BhashaBooks";
    }
}

document.getElementById("languageButton").addEventListener("click", () => {
    document.getElementById("languagePopover").classList.toggle("hidden");
    document.getElementById("languageSearch").focus();
});

document.getElementById("languageSearch").addEventListener("input", event => {
    renderLanguageList(event.target.value);
});

// =====================================
// 1. NAVIGATION
// =====================================

function showSection(sectionId) {
    const sections = document.querySelectorAll(".page-section");

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    const selectedSection = document.getElementById(sectionId);

    if (!selectedSection) return;

    selectedSection.classList.remove("hidden");

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.section === sectionId
        );
    });

    const nativeLabels = nativeNavigation[selectedLanguage] || nativeNavigation["en-IN"];

    document.querySelectorAll(".nav-item").forEach((button, index) => {
        button.textContent = nativeLabels[index] || button.textContent;
    });

    const titles = {
        dashboard: "Dashboard",
        inventory: "Inventory",
        sales: "Sales",
        expenses: "Expenses",
        customers: "Customers"
    };

    const nativeIndex = ["dashboard", "inventory", "sales", "expenses", "customers"].indexOf(sectionId);
    document.getElementById("pageTitle").textContent =
        nativeIndex >= 0 ? nativeLabels[nativeIndex] : (titles[sectionId] || "BhashaBooks");
    applyLocalization();
}

// Sidebar navigation
document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        showSection(button.dataset.section);
    });
});

// View Inventory button
document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        showSection(button.dataset.go);
    });
});


// =====================================
// 2. BACKEND CONNECTION
// =====================================

async function checkConnection() {
    const status = document.getElementById("connectionStatus");

    try {
        const response = await fetch(`${API}/api/health`);

        if (!response.ok) {
            throw new Error("Backend unavailable");
        }

        status.textContent = uiText("Connected");
        status.style.color = "#36d9a5";

    } catch (error) {
        status.textContent = uiText("Disconnected");
        status.style.color = "#ff7777";

        console.error("Backend connection error:", error);
    }
}


// =====================================
// 3. LOAD INVENTORY
// =====================================

async function loadProducts() {
    await loadOtherStats();
    await loadTransactionHistory();
    const dashboardTable =
        document.getElementById("dashboardProducts");

    const inventoryTable =
        document.getElementById("inventoryProducts");

    try {
        const response = await fetch(`${API}/api/products`);

        if (!response.ok) {
            throw new Error("Could not load products");
        }

        const products = await response.json();

        let totalStock = 0;

        if (products.length === 0) {
            dashboardTable.innerHTML =
                `<tr><td colspan="4">${uiText("No products registered yet.")}</td></tr>`;

            inventoryTable.innerHTML =
                `<tr><td colspan="5">${uiText("No products registered yet.")}</td></tr>`;
        } else {
            dashboardTable.innerHTML = products.slice(0, 5).map(product => `
                <tr>
                    <td>${escapeHTML(product.name)}</td>
                    <td>${product.quantity} ${escapeHTML(product.unit)}</td>
                    <td>${formatCurrency(product.purchase_price)}</td>
                    <td>${formatCurrency(product.selling_price)}</td>
                </tr>
            `).join("");

            inventoryTable.innerHTML = products.map(product => `
                <tr>
                    <td>${product.id}</td>
                    <td>${escapeHTML(product.name)}</td>
                    <td>${product.quantity} ${escapeHTML(product.unit)}</td>
                    <td>${formatCurrency(product.purchase_price)}</td>
                    <td>${formatCurrency(product.selling_price)}</td>
                </tr>
            `).join("");
        }

        products.forEach(product => {
            totalStock += Number(product.quantity) || 0;
        });

        document.getElementById("totalProducts").textContent =
            products.length;

        document.getElementById("totalStock").textContent =
            totalStock;

        await loadOtherStats();

    } catch (error) {
        dashboardTable.innerHTML =
            `<tr><td colspan="4">${uiText("Unable to load inventory.")}</td></tr>`;

        inventoryTable.innerHTML =
            `<tr><td colspan="5">${uiText("Unable to load inventory.")}</td></tr>`;

        console.error("Inventory error:", error);
    }
}


// =====================================
// 4. LOAD CUSTOMER AND TRANSACTION STATS
// =====================================

async function loadOtherStats() {
    try {
        const [customerResponse, transactionResponse] =
            await Promise.all([
                fetch(`${API}/api/customers`),
                fetch(`${API}/api/transactions`)
            ]);

        if (!customerResponse.ok || !transactionResponse.ok) {
            throw new Error("Could not load dashboard statistics");
        }

        const customers = await customerResponse.json();
        const transactions = await transactionResponse.json();

        document.getElementById("totalCustomers").textContent =
            customers.length;

        document.getElementById("totalTransactions").textContent =
            transactions.length;

    } catch (error) {
        console.error("Statistics error:", error);
    }
}


// =====================================
// 5. ADD PRODUCT
// =====================================

const productForm = document.getElementById("productForm");

productForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("productMessage");

    const product = {
        name: document.getElementById("productName").value.trim(),
        quantity: Number(document.getElementById("productQuantity").value),
        unit: document.getElementById("productUnit").value.trim(),
        purchase_price: Number(document.getElementById("purchasePrice").value),
        selling_price: Number(document.getElementById("sellingPrice").value)
    };

    if (!product.name || !product.unit) {
        message.textContent = uiText("Please enter all required details.");
        message.style.color = "#dc2626";
        return;
    }

    const submitButton = productForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = uiText("Adding...");

    try {
        const response = await fetch(`${API}/api/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.detail || "Could not add product"
            );
        }

        message.textContent = uiText("Product added successfully!");
        message.style.color = "#159b76";

        productForm.reset();

        document.getElementById("productUnit").value = uiText("packets");

        await loadProducts();

    } catch (error) {
        message.textContent = uiText(error.message);
        message.style.color = "#dc2626";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = uiText("+ Add Product");
    }
});


// =====================================
// 6. REFRESH INVENTORY
// =====================================

document.getElementById("refreshProducts")
    .addEventListener("click", async function() {

        this.disabled = true;
        this.textContent = uiText("Refreshing...");

        await loadProducts();

        this.disabled = false;
        this.textContent = uiText("↻ Refresh");
    });


// =====================================
// 7. SAFE HTML DISPLAY
// =====================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


// =====================================
// 8. START APPLICATION
// =====================================

checkConnection();
loadProducts();
loadLanguages();


// =====================================
// SPEECH PROVIDER AND REVIEW WORKFLOW
// =====================================

class BrowserSpeechRecognitionProvider {
    isAvailable() {
        return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    }

    start(languageCode, onResult, onError, onStart, onEnd) {
        if (!this.isAvailable()) {
            onError(uiText("Speech recognition is not available in this browser. Please use typed input."));
            return null;
        }

        const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new Recognition();
        recognition.lang = languageCode;
        recognition.interimResults = false;
        recognition.continuous = false;
        recognition.onstart = onStart;
        recognition.onend = onEnd;
        recognition.onresult = event => {
            const transcript = event.results?.[0]?.[0]?.transcript?.trim();
            if (transcript) {
                onResult(transcript);
            } else {
                onError(uiText("Voice unavailable"));
            }
        };
        recognition.onerror = event => {
            onError(`Microphone or speech error: ${event.error}`);
        };
        try {
            recognition.start();
        } catch (error) {
            onError(`Microphone or speech error: ${error.message}`);
            return null;
        }
        return recognition;
    }
}

const speechProvider = new BrowserSpeechRecognitionProvider();
let activeRecognition = null;
let isListening = false;

function updateVoiceButton() {
    const button = document.getElementById("voiceButton");
    const resource = window.BHASHABOOKS_LOCALES?.[selectedLanguage];
    const strings = localization[selectedLanguage] || localization["en-IN"];
    const label = isListening
        ? resource?.ui?.Stop || strings.stop
        : resource?.ui?.["Start speaking"] || strings.start;

    button.textContent = `${isListening ? "■" : "🎙"} ${label}`;
    button.classList.toggle("listening", isListening);
}

function speakResponse(text) {
    if (!("speechSynthesis" in window)) return;

    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(voice => voice.lang.toLowerCase().startsWith(selectedLanguage.slice(0, 2).toLowerCase()));
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLanguage;
    if (matchingVoice) utterance.voice = matchingVoice;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

async function interpretVoiceCommand(text) {
    const preview = document.getElementById("voicePreview");
    preview.classList.remove("hidden");
    preview.textContent = uiText("Reviewing command...");

    try {
        const response = await fetch(`${API}/api/voice/interpret`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, language: selectedLanguage })
        });
        const parsed = await response.json();
        if (!response.ok) throw new Error(parsed.detail || "Could not interpret command");

        if (parsed.uncertain || !parsed.intent) {
            preview.innerHTML = `
                <strong>${uiText("Uncertain command")}</strong>
                <p>${escapeHTML(text)}</p>
                <p>${parsed.amount_mismatch
                    ? uiText("The spoken total does not match the catalog price. No transaction was saved.")
                    : uiText("No transaction was saved. Please correct the command or use the forms.")}</p>
            `;
            return;
        }

        preview.innerHTML = `
            <strong>${uiText("Review before saving")}</strong>
            <p><b>${uiText("Intent:")}</b> ${escapeHTML(parsed.intent.replaceAll("_", " "))}</p>
            ${parsed.product_name ? `<p><b>${uiText("Product:")}</b> ${escapeHTML(parsed.product_name)}</p>` : ""}
            ${parsed.quantity ? `<p><b>${uiText("Quantity:")}</b> ${parsed.quantity}</p>` : ""}
            ${parsed.amount ? `<p><b>${uiText("Amount:")}</b> ${formatCurrency(parsed.amount)}</p>` : ""}
            <div class="voice-preview-actions">
                ${parsed.intent === "record_sale" && parsed.product_id
                    ? `<button id="confirmVoiceSale" class="primary-btn" type="button">${uiText("Confirm Sale")}</button>`
                    : ""}
                <button id="cancelVoicePreview" class="secondary-btn" type="button">${uiText("Cancel")}</button>
            </div>
        `;

        document.getElementById("cancelVoicePreview").addEventListener("click", () => {
            preview.classList.add("hidden");
        });

        const confirm = document.getElementById("confirmVoiceSale");
        if (confirm) {
            confirm.addEventListener("click", async () => {
                confirm.disabled = true;
                try {
                    const saleResponse = await fetch(`${API}/api/sales`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            items: [{ product_id: parsed.product_id, quantity: parsed.quantity }],
                            payment_method: "cash"
                        })
                    });
                    const result = await saleResponse.json();
                    if (!saleResponse.ok) throw new Error(result.detail || "Could not save sale");
                    preview.innerHTML = `<strong>${uiText("Sale recorded.")}</strong><p>${uiText("Inventory and transactions have been updated.")}</p>`;
                    speakResponse("Sale recorded. Inventory and transactions have been updated.");
                    await loadProducts();
                    await loadTransactionHistory();
                } catch (error) {
                    preview.innerHTML = `<strong>${uiText("Sale not saved.")}</strong><p>${escapeHTML(uiText(error.message))}</p>`;
                }
            });
        }
    } catch (error) {
        preview.innerHTML = `<strong>${uiText("Unable to review command.")}</strong><p>${escapeHTML(uiText(error.message))}</p>`;
    }
}

document.getElementById("voiceForm").addEventListener("submit", event => {
    event.preventDefault();
    const text = document.getElementById("voiceText").value.trim();
    if (text) interpretVoiceCommand(text);
});

document.getElementById("voiceButton").addEventListener("click", () => {
    if (activeRecognition) {
        activeRecognition.stop();
        activeRecognition = null;
        isListening = false;
        updateVoiceButton();
        return;
    }

    activeRecognition = speechProvider.start(
        selectedLanguage,
        transcript => {
            document.getElementById("voiceText").value = transcript;
            interpretVoiceCommand(transcript);
        },
        error => {
            isListening = false;
            updateVoiceButton();
            const preview = document.getElementById("voicePreview");
            preview.classList.remove("hidden");
            preview.innerHTML = `<strong>${uiText("Voice unavailable")}</strong><p>${escapeHTML(error)}</p>`;
        },
        () => {
            isListening = true;
            updateVoiceButton();
        },
        () => {
            activeRecognition = null;
            isListening = false;
            updateVoiceButton();
        }
    );
});



// =====================================
// 9. SALES MANAGEMENT
// =====================================

// Load products into the sales dropdown
async function loadSaleProducts() {
    const select = document.getElementById("saleProduct");

    try {
        const response = await fetch(`${API}/api/products`);

        if (!response.ok) {
            throw new Error("Could not load products");
        }

        const products = await response.json();

        const availableProducts = products.filter(
            product => Number(product.quantity) > 0
        );

        if (availableProducts.length === 0) {
            select.innerHTML =
                `<option value="">${uiText("No stock available")}</option>`;
            return;
        }

        select.innerHTML =
            `<option value="">${uiText("Choose a product")}</option>` +
            availableProducts.map(product => `
                <option value="${product.id}">
                    ${escapeHTML(product.name)}
                    — ${uiText("Stock")}: ${product.quantity}
                    — ${formatCurrency(product.selling_price)}
                </option>
            `).join("");

    } catch (error) {
        select.innerHTML =
            `<option value="">${uiText("Unable to load products")}</option>`;

        console.error("Sales product loading error:", error);
    }
}


// Load dropdown whenever Sales is opened
document.querySelector('[data-section="sales"]')
    .addEventListener("click", loadSaleProducts);


// Record a sale
const saleForm = document.getElementById("saleForm");

saleForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("saleMessage");
    const submitButton = saleForm.querySelector(
        'button[type="submit"]'
    );

    const sale = {
        items: [
            {
                product_id: Number(
                    document.getElementById("saleProduct").value
                ),
                quantity: Number(
                    document.getElementById("saleQuantity").value
                )
            }
        ],
        payment_method:
            document.getElementById("salePayment").value
    };

    if (!sale.items[0].product_id || sale.items[0].quantity < 1) {
        message.textContent = uiText("Please select a product and valid quantity.");
        message.style.color = "#dc2626";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = uiText("Recording Sale...");

    try {
        const response = await fetch(`${API}/api/sales`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(sale)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.detail || "Unable to record sale"
            );
        }

        message.textContent = uiText("Sale recorded successfully! Inventory has been updated.");

        message.style.color = "#159b76";

        saleForm.reset();

        await loadProducts();
        await loadSaleProducts();

    } catch (error) {
        message.textContent = uiText(error.message);
        message.style.color = "#dc2626";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = uiText("+ Record Sale");
    }
});


// =====================================
// 10. EXPENSE MANAGEMENT
// =====================================

// Load expense history
async function loadExpenses() {
    const table = document.getElementById("expenseHistory");

    try {
        const response = await fetch(`${API}/api/expenses`);

        if (!response.ok) {
            throw new Error("Unable to load expenses");
        }

        const expenses = await response.json();

        if (expenses.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="4">${uiText("No expenses recorded yet.")}</td>
                </tr>
            `;
            return;
        }

        table.innerHTML = expenses.map(expense => `
            <tr>
                <td>${escapeHTML(expense.description)}</td>
                <td>${formatCurrency(expense.amount)}</td>
                <td>${escapeHTML(uiText((expense.payment_method || "—").toUpperCase()))}</td>
                <td>${escapeHTML(expense.created_at || "—")}</td>
            </tr>
        `).join("");

    } catch (error) {
        table.innerHTML = `
            <tr>
                <td colspan="4">${uiText("Unable to load expenses.")}</td>
            </tr>
        `;

        console.error("Expense loading error:", error);
    }
}


// Load expenses whenever the page is opened
document.querySelector('[data-section="expenses"]')
    .addEventListener("click", loadExpenses);


// Submit a new expense
document.getElementById("expenseForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const form = this;
        const message = document.getElementById("expenseMessage");
        const button = form.querySelector('button[type="submit"]');

        const expense = {
            description: document.getElementById("expenseDescription")
                .value.trim(),

            amount: Number(
                document.getElementById("expenseAmount").value
            ),

            payment_method: document.getElementById("expensePayment").value
        };

        if (!expense.description || expense.amount <= 0) {
            message.textContent = uiText("Enter a valid description and amount.");
            message.style.color = "#dc2626";
            return;
        }

        button.disabled = true;
        button.textContent = uiText("Saving...");

        try {
            const response = await fetch(`${API}/api/expenses`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(expense)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.detail || "Unable to save expense");
            }

            message.textContent = uiText("Expense recorded successfully!");
            message.style.color = "#159b76";

            form.reset();

            await loadExpenses();
            await loadProducts();

        } catch (error) {
            message.textContent = uiText(error.message);
            message.style.color = "#dc2626";

        } finally {
            button.disabled = false;
            button.textContent = uiText("+ Record Expense");
        }
    });


// Refresh expense history
document.getElementById("refreshExpenses")
    .addEventListener("click", async function() {

        this.disabled = true;
        this.textContent = uiText("Refreshing...");

        await loadExpenses();

        this.disabled = false;
        this.textContent = uiText("↻ Refresh");
    });


// =====================================
// 11. CUSTOMER MANAGEMENT
// =====================================

// Load customers and display them
async function loadCustomers() {
    const table = document.getElementById("customerTable");
    const dropdown = document.getElementById("creditCustomer");

    try {
        const response = await fetch(`${API}/api/customers`);

        if (!response.ok) {
            throw new Error("Unable to load customers");
        }

        const customers = await response.json();

        if (customers.length === 0) {
            table.innerHTML = `
                <tr><td colspan="4">${uiText("No customers registered yet.")}</td></tr>
            `;
        } else {
            table.innerHTML = customers.map(customer => `
                <tr>
                    <td>${customer.id}</td>
                    <td>${escapeHTML(customer.name)}</td>
                    <td>${escapeHTML(customer.phone || "—")}</td>
                    <td>${formatCurrency(customer.credit_balance || 0)}</td>
                </tr>
            `).join("");
        }

        dropdown.innerHTML =
            `<option value="">${uiText("Choose a customer")}</option>` +
            customers.map(customer => `
                <option value="${customer.id}">
                    ${escapeHTML(customer.name)}
                </option>
            `).join("");

        document.getElementById("totalCustomers").textContent =
            customers.length;

    } catch (error) {
        table.innerHTML = `
            <tr><td colspan="4">${uiText("Unable to load customers.")}</td></tr>
        `;

        dropdown.innerHTML =
            '<option value="">Unable to load customers</option>';

        console.error("Customer loading error:", error);
    }
}


// Load customers when page opens
document.querySelector('[data-section="customers"]')
    .addEventListener("click", loadCustomers);


// Register a customer
document.getElementById("customerForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const form = this;
        const message = document.getElementById("customerMessage");
        const button = form.querySelector('button[type="submit"]');

        const customer = {
            name: document.getElementById("customerName").value.trim(),
            phone: document.getElementById("customerPhone").value.trim() || null
        };

        button.disabled = true;
        button.textContent = uiText("Registering...");

        try {
            const response = await fetch(`${API}/api/customers`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(customer)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.detail || "Registration failed");
            }

            message.textContent = uiText("Customer registered successfully!");
            message.style.color = "#159b76";

            form.reset();

            await loadCustomers();
            await loadProducts();

        } catch (error) {
            message.textContent = uiText(error.message);
            message.style.color = "#dc2626";

        } finally {
            button.disabled = false;
            button.textContent = uiText("+ Register Customer");
        }
    });


// Add customer credit
document.getElementById("creditForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const form = this;
        const message = document.getElementById("creditMessage");
        const button = form.querySelector('button[type="submit"]');

        const customerId =
            document.getElementById("creditCustomer").value;

        const amount =
            Number(document.getElementById("creditAmount").value);

        if (!customerId || amount <= 0) {
            message.textContent = uiText("Select a customer and enter a valid amount.");
            message.style.color = "#dc2626";
            return;
        }

        button.disabled = true;
        button.textContent = uiText("Saving...");

        try {
            const response = await fetch(
                `${API}/api/customers/${customerId}/credit`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ amount })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.detail || "Unable to record credit");
            }

            message.textContent = uiText("Customer credit recorded successfully!");
            message.style.color = "#159b76";

            form.reset();

            await loadCustomers();
            await loadProducts();

        } catch (error) {
            message.textContent = uiText(error.message);
            message.style.color = "#dc2626";

        } finally {
            button.disabled = false;
            button.textContent = uiText("+ Add Credit");
        }
    });


// Refresh customers
document.getElementById("refreshCustomers")
    .addEventListener("click", async function() {

        this.disabled = true;
        this.textContent = uiText("Refreshing...");

        await loadCustomers();

        this.disabled = false;
        this.textContent = uiText("↻ Refresh");
    });


// =====================================
// 12. TRANSACTION HISTORY
// =====================================

async function loadTransactionHistory() {
    const table = document.getElementById("transactionHistory");

    try {
        const response = await fetch(`${API}/api/transactions`);

        if (!response.ok) {
            throw new Error("Unable to load transactions");
        }

        const transactions = await response.json();

        if (transactions.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="5">${uiText("No transactions recorded yet.")}</td>
                </tr>
            `;
            return;
        }

        // Show newest transactions first, up to 10
        const recent = [...transactions].reverse().slice(0, 10);

        table.innerHTML = recent.map(transaction => {
            const type = String(transaction.transaction_type || "unknown");

            const typeLabel = type === "sale" ? uiText("Sale") :
                              type === "expense" ? uiText("Expense") : type;

            const date = transaction.created_at
                ? new Date(
                    transaction.created_at.replace(" ", "T") + "Z"
                  ).toLocaleString()
                : "—";

            return `
                <tr>
                    <td>
                        <span class="transaction-type ${escapeHTML(type)}">
                            ${escapeHTML(typeLabel)}
                        </span>
                    </td>
                    <td>${escapeHTML(transaction.description)}</td>
                    <td>${formatCurrency(transaction.amount)}</td>
                    <td>${escapeHTML(
                        uiText((transaction.payment_method || "—").toUpperCase())
                    )}</td>
                    <td>${escapeHTML(date)}</td>
                </tr>
            `;
        }).join("");

    } catch (error) {
        table.innerHTML = `
            <tr>
                <td colspan="5">${uiText("Unable to load transaction history.")}</td>
            </tr>
        `;

        console.error("Transaction history error:", error);
    }
}


// Refresh button
document.getElementById("refreshTransactions")
    .addEventListener("click", async function() {

        this.disabled = true;
        this.textContent = uiText("Refreshing...");

        await loadTransactionHistory();

        this.disabled = false;
        this.textContent = uiText("↻ Refresh");
    });
