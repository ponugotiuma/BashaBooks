
from fastapi import FastAPI
from datetime import datetime
from backend.database import initialize_db, get_connection
from pydantic import BaseModel, Field
from fastapi import HTTPException
import sqlite3
from typing import Literal
from backend.voice import LANGUAGES, interpret_command

# Create our BhashaBooks application
app = FastAPI(
    title="BhashaBooks API",
    description="A voice-first business assistant for Indian shopkeepers",
    version="1.0.0"
)


# Data required when adding a product
class ProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    quantity: int = Field(ge=0)
    unit: str = "packets"
    purchase_price: float = Field(ge=0)
    selling_price: float = Field(ge=0)


# Information required to register a customer
class CustomerCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    phone: str | None = None


# Information required to update customer credit
class CreditUpdate(BaseModel):
    amount: float = Field(gt=0)



# Data required when updating stock
class StockUpdate(BaseModel):
    quantity: int = Field(ge=0)


# Initialize the database when the server starts
@app.on_event("startup")
def startup_event():
    initialize_db()

# First API endpoint: Check whether the app is running
@app.get("/")
def home():
    return {
        "message": "Welcome to BhashaBooks!",
        "tagline": "Your business. Your language. Just speak.",
        "status": "running"
    }


# Second API endpoint: Get application information
@app.get("/api/info")
def app_info():
    return {
        "app_name": "BhashaBooks",
        "purpose": "Manage small businesses through voice",
        "language_registry": "/api/languages",
        "features": [
            "Voice-based sales recording",
            "Expense tracking",
            "Inventory management",
            "Customer credit management",
            "Business analytics"
        ]
    }


# Third API endpoint: Check server health
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    }

# Check whether database tables exist
@app.get("/api/db-status")
def database_status():
    connection = get_connection()

    try:
        cursor = connection.execute("""
            SELECT name FROM sqlite_master
            WHERE type='table'
            AND name NOT LIKE 'sqlite_%'
        """)

        tables = [row["name"] for row in cursor.fetchall()]

        return {
            "database": "connected",
            "tables": tables
        }

    finally:
        connection.close()


# ADD A NEW PRODUCT
@app.post("/api/products")
def add_product(product: ProductCreate):

    connection = get_connection()

    try:
        cursor = connection.execute("""
            INSERT INTO products
            (name, quantity, unit, purchase_price, selling_price)
            VALUES (?, ?, ?, ?, ?)
        """, (
            product.name.strip(),
            product.quantity,
            product.unit,
            product.purchase_price,
            product.selling_price
        ))

        connection.commit()

        return {
            "message": "Product added successfully!",
            "product_id": cursor.lastrowid,
            "product": product.model_dump()
        }

    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=409,
            detail="Product already exists. Use a different name."
        )

    finally:
        connection.close()


# VIEW ALL PRODUCTS
@app.get("/api/products")
def get_products():

    connection = get_connection()

    try:
        cursor = connection.execute("""
            SELECT * FROM products ORDER BY name
        """)

        products = [dict(row) for row in cursor.fetchall()]

        return products

    finally:
        connection.close()


# UPDATE PRODUCT STOCK
@app.patch("/api/products/{product_id}/stock")
def update_stock(product_id: int, stock: StockUpdate):

    connection = get_connection()

    try:
        cursor = connection.execute("""
            UPDATE products
            SET quantity = ?
            WHERE id = ?
        """, (stock.quantity, product_id))

        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=404,
                detail="Product not found."
            )

        connection.commit()

        return {
            "message": "Stock updated successfully!",
            "product_id": product_id,
            "new_quantity": stock.quantity
        }

    finally:
        connection.close()


# One product inside a sale
class SaleItem(BaseModel):
    product_id: int = Field(gt=0)
    quantity: int = Field(gt=0)


# Complete sale information
class SaleCreate(BaseModel):
    items: list[SaleItem] = Field(min_length=1)
    payment_method: Literal["cash", "upi", "card"] = "cash"


# RECORD A SALE
@app.post("/api/sales")
def record_sale(sale: SaleCreate):

    connection = get_connection()

    try:
        # Start one database transaction.
        # Either all changes succeed or none are saved.
        connection.execute("BEGIN")

        # Prevent the same product being repeated in one request
        product_ids = [item.product_id for item in sale.items]

        if len(product_ids) != len(set(product_ids)):
            raise HTTPException(
                status_code=400,
                detail="Do not repeat a product in one sale."
            )

        total_amount = 0
        sale_details = []

        # Check products and calculate the sale total
        for item in sale.items:

            cursor = connection.execute("""
                SELECT id, name, quantity, selling_price
                FROM products
                WHERE id = ?
            """, (item.product_id,))

            product = cursor.fetchone()

            if product is None:
                raise HTTPException(
                    status_code=404,
                    detail=f"Product ID {item.product_id} not found."
                )

            if product["quantity"] < item.quantity:
                raise HTTPException(
                    status_code=400,
                    detail=f"Insufficient stock for {product['name']}."
                )

            unit_price = product["selling_price"]
            item_total = unit_price * item.quantity

            total_amount += item_total

            sale_details.append({
                "product_id": product["id"],
                "product_name": product["name"],
                "quantity": item.quantity,
                "unit_price": unit_price,
                "item_total": item_total
            })

        # Save the main sale transaction
        cursor = connection.execute("""
            INSERT INTO transactions
            (transaction_type, description, amount, payment_method)
            VALUES (?, ?, ?, ?)
        """, (
            "sale",
            "Product sale",
            total_amount,
            sale.payment_method
        ))

        transaction_id = cursor.lastrowid

        # Save each product and update its stock
        for item in sale.items:

            product = next(
                p for p in sale_details
                if p["product_id"] == item.product_id
            )

            connection.execute("""
                INSERT INTO sale_items
                (transaction_id, product_id, quantity, unit_price)
                VALUES (?, ?, ?, ?)
            """, (
                transaction_id,
                item.product_id,
                item.quantity,
                product["unit_price"]
            ))

            connection.execute("""
                UPDATE products
                SET quantity = quantity - ?
                WHERE id = ? AND quantity >= ?
            """, (
                item.quantity,
                item.product_id,
                item.quantity
            ))

        # Save everything together
        connection.commit()

        return {
            "message": "Sale recorded successfully!",
            "transaction_id": transaction_id,
            "total_amount": round(total_amount, 2),
            "payment_method": sale.payment_method,
            "items": sale_details
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        connection.close()


# VIEW ALL TRANSACTIONS
@app.get("/api/transactions")
def get_transactions():

    connection = get_connection()

    try:
        cursor = connection.execute("""
            SELECT *
            FROM transactions
            ORDER BY id DESC
        """)

        transactions = [
            dict(row) for row in cursor.fetchall()
        ]

        return transactions

    finally:
        connection.close()


# Information required to record a business expense
class ExpenseCreate(BaseModel):
    description: str = Field(min_length=1, max_length=200)
    amount: float = Field(gt=0)
    payment_method: Literal["cash", "upi", "card"] = "cash"


# RECORD A BUSINESS EXPENSE
@app.post("/api/expenses")
def record_expense(expense: ExpenseCreate):

    connection = get_connection()

    try:
        cursor = connection.execute("""
            INSERT INTO transactions
            (transaction_type, description, amount, payment_method)
            VALUES (?, ?, ?, ?)
        """, (
            "expense",
            expense.description.strip(),
            expense.amount,
            expense.payment_method
        ))

        connection.commit()

        return {
            "message": "Expense recorded successfully!",
            "transaction_id": cursor.lastrowid,
            "description": expense.description,
            "amount": expense.amount,
            "payment_method": expense.payment_method
        }

    finally:
        connection.close()


# VIEW ALL BUSINESS EXPENSES
@app.get("/api/expenses")
def get_expenses():

    connection = get_connection()

    try:
        cursor = connection.execute("""
            SELECT *
            FROM transactions
            WHERE transaction_type = 'expense'
            ORDER BY id DESC
        """)

        expenses = [
            dict(row) for row in cursor.fetchall()
        ]

        return expenses

    finally:
        connection.close()


# ADD A CUSTOMER
@app.post("/api/customers")
def add_customer(customer: CustomerCreate):

    connection = get_connection()

    try:
        cursor = connection.execute("""
            INSERT INTO customers (name, phone)
            VALUES (?, ?)
        """, (
            customer.name.strip(),
            customer.phone
        ))

        connection.commit()

        return {
            "message": "Customer added successfully!",
            "customer_id": cursor.lastrowid,
            "name": customer.name
        }

    finally:
        connection.close()


# VIEW ALL CUSTOMERS
@app.get("/api/customers")
def get_customers():

    connection = get_connection()

    try:
        cursor = connection.execute("""
            SELECT * FROM customers ORDER BY name
        """)

        customers = [
            dict(row) for row in cursor.fetchall()
        ]

        return customers

    finally:
        connection.close()


# ADD AN AMOUNT TO A CUSTOMER'S CREDIT BALANCE
@app.post("/api/customers/{customer_id}/credit")
def add_customer_credit(
    customer_id: int,
    credit: CreditUpdate
):

    connection = get_connection()

    try:
        connection.execute("BEGIN")

        cursor = connection.execute("""
            UPDATE customers
            SET credit_balance = credit_balance + ?
            WHERE id = ?
        """, (credit.amount, customer_id))

        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=404,
                detail="Customer not found."
            )

        connection.execute("""
            INSERT INTO transactions
            (transaction_type, description, amount, payment_method, customer_id)
            VALUES (?, ?, ?, ?, ?)
        """, (
            "sale",
            "Customer credit adjustment",
            credit.amount,
            "credit",
            customer_id
        ))

        cursor = connection.execute("""
            SELECT credit_balance FROM customers
            WHERE id = ?
        """, (customer_id,))

        balance = cursor.fetchone()["credit_balance"]

        connection.commit()

        return {
            "message": "Customer credit updated!",
            "customer_id": customer_id,
            "added_credit": credit.amount,
            "total_credit_balance": balance
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        connection.close()


# RECORD CUSTOMER CREDIT PAYMENT
@app.post("/api/customers/{customer_id}/payment")
def collect_customer_payment(
    customer_id: int,
    payment: CreditUpdate
):

    connection = get_connection()

    try:
        connection.execute("BEGIN")

        cursor = connection.execute("""
            SELECT credit_balance FROM customers
            WHERE id = ?
        """, (customer_id,))

        customer = cursor.fetchone()

        if customer is None:
            raise HTTPException(
                status_code=404,
                detail="Customer not found."
            )

        if payment.amount > customer["credit_balance"]:
            raise HTTPException(
                status_code=400,
                detail="Payment exceeds the outstanding credit balance."
            )

        connection.execute("""
            UPDATE customers
            SET credit_balance = credit_balance - ?
            WHERE id = ?
        """, (payment.amount, customer_id))

        connection.execute("""
            INSERT INTO transactions
            (transaction_type, description, amount, payment_method, customer_id)
            VALUES (?, ?, ?, ?, ?)
        """, (
            "expense",
            "Customer credit payment received",
            payment.amount,
            "cash",
            customer_id
        ))

        cursor = connection.execute("""
            SELECT credit_balance FROM customers
            WHERE id = ?
        """, (customer_id,))

        balance = cursor.fetchone()["credit_balance"]

        connection.commit()

        return {
            "message": "Customer payment recorded!",
            "customer_id": customer_id,
            "payment_received": payment.amount,
            "remaining_credit": balance
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        connection.close()


class VoiceInterpretRequest(BaseModel):
    text: str = Field(min_length=1, max_length=500)
    language: str = "en-IN"


@app.post("/api/voice/interpret")
def interpret_voice_command(request: VoiceInterpretRequest):
    return interpret_command(request.text).to_dict()
    text = " ".join(request.text.lower().strip().split())

    intent = None
    if any(word in text for word in (
        "sell", "sale", "sold", "ammanu", "sell kiye", "vikk",
        "విక్ర", "बेच", "विक्री"
    )):
        intent = "record_sale"
    elif any(word in text for word in (
        "expense", "spent", "bill", "kharcha", "ఖర్చ", "खर्च"
    )):
        intent = "record_expense"
    elif any(word in text for word in (
        "stock", "inventory", "available", "మిగిల", "स्टॉक", "स voorraad"
    )):
        intent = "query_stock"

    import re
    numbers = [int(value) for value in re.findall(r"\b\d+\b", text)]
    quantity = numbers[0] if numbers else None
    amount = None
    amount_match = re.search(
        r"(?:rupees?|rs\.?|₹)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:rupees?|rs\.?|₹)",
        text,
        re.IGNORECASE
    )
    if amount_match:
        amount = float(amount_match.group(1) or amount_match.group(2))

    product_id = None
    product_name = None
    if intent in ("record_sale", "query_stock"):
        connection = get_connection()
        try:
            products = connection.execute(
                "SELECT id, name FROM products ORDER BY name"
            ).fetchall()
            product_match = next(
                (
                    product for product in products
                    if product["name"].lower() in text
                ),
                None
            )
            if product_match:
                product_id = product_match["id"]
                product_name = product_match["name"]
        finally:
            connection.close()

    uncertain = intent is None or (intent == "record_sale" and (
        product_id is None or quantity is None
    ))

    return {
        "intent": intent,
        "product_id": product_id,
        "product_name": product_name,
        "quantity": quantity,
        "amount": amount,
        "currency": "INR",
        "requires_confirmation": True,
        "uncertain": uncertain
    }


@app.get("/api/languages")
def get_language_support():
    return [
        {"code": "auto", "native": "Auto", "name": "Automatic detection", "speech": "unavailable", "direction": "ltr"},
        {"code": "en-IN", "native": "English", "name": "English", "speech": "unvalidated", "direction": "ltr"},
        *LANGUAGES,
    ]
    return [
        {"code": "en-IN", "native": "English", "name": "English", "speech": "unvalidated"},
        {"code": "as-IN", "native": "অসমীয়া", "name": "Assamese", "speech": "unvalidated"},
        {"code": "bn-IN", "native": "বাংলা", "name": "Bengali", "speech": "unvalidated"},
        {"code": "brx-IN", "native": "बड़ो", "name": "Bodo", "speech": "unavailable"},
        {"code": "doi-IN", "native": "डोगरी", "name": "Dogri", "speech": "unavailable"},
        {"code": "gu-IN", "native": "ગુજરાતી", "name": "Gujarati", "speech": "unvalidated"},
        {"code": "hi-IN", "native": "हिन्दी", "name": "Hindi", "speech": "unvalidated"},
        {"code": "kn-IN", "native": "ಕನ್ನಡ", "name": "Kannada", "speech": "unvalidated"},
        {"code": "ks-IN", "native": "کٲشُر", "name": "Kashmiri", "speech": "unavailable"},
        {"code": "kok-IN", "native": "कोंकणी", "name": "Konkani", "speech": "unavailable"},
        {"code": "mai-IN", "native": "मैथिली", "name": "Maithili", "speech": "unavailable"},
        {"code": "ml-IN", "native": "മലയാളം", "name": "Malayalam", "speech": "unvalidated"},
        {"code": "mni-IN", "native": "মৈতৈলোন্", "name": "Manipuri (Meitei)", "speech": "unavailable"},
        {"code": "mr-IN", "native": "मराठी", "name": "Marathi", "speech": "unvalidated"},
        {"code": "ne-IN", "native": "नेपाली", "name": "Nepali", "speech": "unavailable"},
        {"code": "or-IN", "native": "ଓଡ଼ିଆ", "name": "Odia", "speech": "unvalidated"},
        {"code": "pa-IN", "native": "ਪੰਜਾਬੀ", "name": "Punjabi", "speech": "unvalidated"},
        {"code": "sa-IN", "native": "संस्कृतम्", "name": "Sanskrit", "speech": "unavailable"},
        {"code": "sat-IN", "native": "ᱥᱟᱱᱛᱟᱲᱤ", "name": "Santali", "speech": "unavailable"},
        {"code": "sd-IN", "native": "سنڌي", "name": "Sindhi", "speech": "unavailable"},
        {"code": "ta-IN", "native": "தமிழ்", "name": "Tamil", "speech": "unvalidated"},
        {"code": "te-IN", "native": "తెలుగు", "name": "Telugu", "speech": "unvalidated"},
        {"code": "ur-IN", "native": "اردو", "name": "Urdu", "speech": "unvalidated"},
        {"code": "auto", "native": "Auto", "name": "Automatic detection", "speech": "unavailable"}
    ]

from fastapi.staticfiles import StaticFiles
from pathlib import Path

FRONTEND_PATH = Path(__file__).resolve().parent.parent / "frontend"

app.mount(
    "/app",
    StaticFiles(directory=FRONTEND_PATH, html=True),
    name="frontend"
)