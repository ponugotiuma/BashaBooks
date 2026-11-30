# BhashaBooks

**Your business. Your language. Just speak.**

BhashaBooks is a voice-first business assistant concept for small
retailers in India. It is designed to help kirana and neighbourhood shop
owners record everyday business activity---such as sales, stock changes,
expenses and customer credit---using simple spoken instructions in
familiar languages.

> **Project status:** Demonstration prototype. It includes a web dashboard,
> core shop-management workflows, a 22-language selector and interface
> resources, browser speech input, and a review-before-save command flow.
> Browser speech recognition and translation quality have not been
> validated across languages/devices. The command parser has limited
> vocabulary and is not production-ready.

## Contents

-   [Problem]
-   [Who it is for]
-   [How BhashaBooks works]
-   [Key capabilities]
-   [Architecture]
-   [Technology stack]
-   [Project structure]
-   [Run locally]
-   [API overview]
-   [Example workflow]
-   [Current status and next steps]
-   [Safety and data integrity]
-   [Limitations]
-   [Team]

## Problem

Small retailers handle many small but important updates during the day:
recording sales, checking stock, tracking expenses, and remembering
customer dues. When these updates are spread across notebooks, memory,
spreadsheets, or separate applications, records can become delayed or
inconsistent.

Typing into forms can also interrupt customer service. BhashaBooks
explores a simpler interaction: let the shopkeeper speak a business
instruction, review what the system understood, and confirm the entry.

## Who it is for

**Primary users** - Kirana and neighbourhood shop owners. - Small
independent retailers who manage sales, inventory and expenses
themselves.

**Secondary users** - Shop assistants or staff who enter sales and stock
updates.

The initial focus is a small pilot with retailers who have access to a
smartphone or computer. The product should be validated with real users
before expanding to more business types or regions.

## How BhashaBooks works

The intended voice workflow is:

1.  **Speak:** The shopkeeper says an instruction in a supported
    language.
2.  **Interpret:** The application identifies the intended action and
    extracts details such as product, quantity and amount.
3.  **Review:** The application displays the interpreted entry.
4.  **Confirm or correct:** The shopkeeper approves it or edits the
    details.
5.  **Save:** The backend validates and stores the approved transaction.
6.  **Refresh:** Relevant inventory, transaction and dashboard views are
    updated.

Example command:

> "I sold 5 rice packets for 250 rupees."

Expected interpretation:

-   Action: Sale
-   Product: Rice
-   Quantity: 5 packets
-   Total amount: ₹250

This is an illustrative example. Actual speech recognition and command
parsing must be tested with the target browser, device and language.

## Key capabilities

### Implemented in the prototype

-   Dashboard with business overview.
-   Product and inventory management.
-   Sales recording with stock reduction.
-   Expense recording.
-   Customer registration.
-   Customer credit-balance management.
-   Transaction history view.
-   Searchable selector for English and the 22 scheduled Indian languages,
    saved preference, browser-locale selection, and RTL layout.
-   Interface resource packs for the scheduled languages; text coverage
    and translation quality still need human review.
-   Browser speech-input provider, typed fallback, command review, and
    confirmation before saving supported sale commands.
-   Voice sale totals are checked against the product catalog; mismatches
    are rejected for correction rather than silently saved.
-   Speech-language status matrix. Languages remain unvalidated until
    tested on target browsers and devices.

### Not yet validated or production-ready

-   Speech-recognition availability, accuracy, accents, and code-switching
    across listed languages and devices.
-   Full localization of every dynamic message and professional review of
    native-language translations.
-   Broad native-language command understanding; the current parser uses
    limited phrase matching and is not general speech intelligence.
-   Accounting reconciliation, reliable profit reporting, authentication,
    and production deployment.

Automatic language selection follows the browser's preferred locale; it
does not identify the language a person is speaking. Browser speech
recognition may process audio externally depending on the browser/provider.

## Architecture

``` text
                 SHOP OWNER / STAFF
                         |
             Web browser (desktop/mobile)
                         |
          +--------------v---------------+
          |       Frontend               |
          |  HTML + CSS + JavaScript     |
          |                              |
          | Dashboard / Inventory        |
          | Sales / Expenses / Customers |
          | Transaction History          |
          | Voice UI (planned)           |
          +--------------+---------------+
                         |
                    HTTP / JSON
                         |
          +--------------v---------------+
          |       FastAPI Backend        |
          |                              |
          | API routes and validation    |
          | Product and stock logic      |
          | Sales and expense logic      |
          | Customer and credit logic    |
          +--------------+---------------+
                         |
                   SQL queries
                         |
          +--------------v---------------+
          |          SQLite              |
          |                              |
          | products                     |
          | customers                    |
          | transactions                 |
          | sale_items                   |
          +------------------------------+

 Prototype voice path:
 Microphone -> Browser speech recognition -> command interpretation
           -> user review/confirmation -> FastAPI -> SQLite
```

Speech recognition and command interpretation are prototype features.
The language matrix intentionally does not mark untested speech support
as validated.

### Request lifecycle

1.  The frontend sends an HTTP request to a FastAPI endpoint.
2.  FastAPI validates the request data.
3.  Business logic checks the requested operation (for example, whether
    enough stock exists).
4.  The backend writes the change to SQLite.
5.  The API returns a success or error response.
6.  The frontend refreshes the relevant screen.

The backend is the source of truth for saved records. The browser should
not independently change inventory or financial balances.

## Technology stack

  -----------------------------------------------------------------------
  Layer                   Technology              Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                HTML, CSS, JavaScript   Dashboard and user
                                                  interaction

  Backend                 Python, FastAPI         API endpoints and
                                                  business logic

  Database                SQLite                  Local prototype data
                                                  storage

  API testing             FastAPI Swagger UI      Inspect and test API
                                                  routes

  Voice input             Browser Web Speech API  Speech-to-text, subject
                                                  to browser/device support;
                                                  not validated across languages
  Voice output            Browser SpeechSynthesis Spoken confirmations
                          API                     where a matching voice
                                                  is available

  Packaging               Docker Compose          Reproducible deployment
                          (planned)               
  -----------------------------------------------------------------------

## Project structure

The current project is organized approximately as follows:

``` text
BhashaBooks/
├── backend/
│   ├── main.py             # FastAPI application and API routes
│   ├── database.py         # SQLite setup and database initialization
│   └── voice.py            # Language registry and limited command parser
│
├── frontend/
│   ├── index.html          # Dashboard and application sections
│   ├── style.css           # Layout and visual styling
│   ├── app.js              # Frontend logic, localization and voice workflow
│   └── locales.js          # Scheduled-language interface resources
│
├── tests/
│   └── test_voice.py       # Focused language registry/parser tests
│
├── .gitignore
├── README.md
└── BhashaBooks_PDF.pdf     # Project presentation document
```

The SQLite database is initialized by the backend and may be generated
locally. Do not submit a virtual environment, secrets, or real
customer/business data.

## Run locally

### Prerequisites

-   Python 3.10 or later recommended.
-   Git.
-   A modern browser.
-   VS Code or another code editor (optional).

### 1. Clone the repository

Replace the placeholder with the URL of the public GitHub repository:

``` bash
git clone <YOUR_PUBLIC_GITHUB_REPOSITORY_URL>
cd BhashaBooks
```

### 2. Create and activate a virtual environment

**Windows PowerShell:**

``` powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, use Command Prompt:

``` bat
.venv\Scripts\activate.bat
```

### 3. Install dependencies

``` bash
python -m pip install --upgrade pip
pip install fastapi "uvicorn[standard]"
```

If a `requirements.txt` file is maintained in the repository, use:

``` bash
pip install -r requirements.txt
```

Keep `requirements.txt` synchronized with the packages the project
actually imports.

### 4. Start the backend

Run this command from the **project root** (the folder containing
`backend` and `frontend`):

``` bash
uvicorn backend.main:app --reload
```

### 5. Open the application

-   Main application: http://127.0.0.1:8000/app/
-   API documentation: http://127.0.0.1:8000/docs
-   Health endpoint: http://127.0.0.1:8000/api/health

Stop the development server with `Ctrl + C`.

### Troubleshooting

-   **`ModuleNotFoundError`:** Confirm the virtual environment is active
    and install the missing dependency.
-   **`Address already in use`:** Stop the other server using port 8000,
    or start Uvicorn on another port and update the URL.
-   **Dashboard loads without styling:** Check that `frontend/style.css`
    exists and open `http://127.0.0.1:8000/app/style.css`.
-   **API request fails:** Open `/docs`, check the endpoint response,
    and inspect the terminal running Uvicorn.
-   **Database seems empty:** Confirm the application is using the
    expected local database file. The SQLite database is local
    development data, not shared automatically between machines.

## API overview

The prototype has been developed around these API routes. Confirm the
exact request fields and response schemas in `/docs` because they may
change as the application evolves.

  ----------------------------------------------------------------------------------------
  Method                  Endpoint                                 Purpose
  ----------------------- ---------------------------------------- -----------------------
  GET                     `/`                                      Backend welcome/status
                                                                   response

  GET                     `/api/info`                              Basic application
                                                                   information

  GET                     `/api/health`                            Health check

  GET                     `/api/db-status`                         Database/table status

  GET                     `/api/products`                          List products

  POST                    `/api/products`                          Add a product

  PATCH                   `/api/products/{product_id}/stock`       Update product stock

  POST                    `/api/sales`                             Record a sale

  GET                     `/api/transactions`                      List transactions

  POST                    `/api/expenses`                          Record an expense

  GET                     `/api/expenses`                          List expenses

  POST                    `/api/customers`                         Register a customer

  GET                     `/api/customers`                         List customers

  POST                    `/api/customers/{customer_id}/credit`    Adjust customer credit
                                                                   balance

  POST                    `/api/customers/{customer_id}/payment`   Record a customer
                                                                   payment
  ----------------------------------------------------------------------------------------

## Example workflow

A shopkeeper records a sale:

1.  Select a product from the sales screen.
2.  Enter the quantity and payment method.
3.  Submit the sale.
4.  The backend validates the product and available stock.
5.  The sale is recorded and stock is reduced.
6.  The dashboard and inventory view can be refreshed to show the
    updated values.

The prototype voice workflow can interpret a limited set of commands,
show the parsed result, and require confirmation before saving supported
sale actions. Verify the product, quantity, and amount in the review
before confirming; unrecognized or uncertain commands must not be treated
as supported.

## Current status and next steps

| Area | Status |
| --- | --- |
| FastAPI, SQLite, and core shop-management workflows | Implemented in prototype; tested locally |
| Dashboard, inventory, sales, expenses, customers, and history | Implemented in prototype |
| 22-language registry, selector, persistence, and interface resources | Implemented; translation coverage/quality needs human review |
| Browser speech input and typed fallback | Implemented; recognition not validated across target browsers/devices |
| Command interpretation and confirmation flow | Implemented for limited supported phrases; not general multilingual understanding |
| Accounting reconciliation and reliable profit reporting | Required before launch |
| Authentication, secure deployment, Docker, and clean-clone test | Not implemented/verified |

### Recommended build order

1.  Verify each screen and API using fresh, disposable test data.
2.  Review customer credit and repayment accounting; do not classify
    repayments as business expenses.
3.  Test browser speech and voice availability on each intended device
    before claiming language support.
4.  Have native speakers review translations and test native/code-switched
    commands; expand parsing only when measured.
5.  Test ambiguous commands, network failures, and low-stock cases.
6.  Add authentication, secure deployment, backups, and clean-clone
    setup before any real-world use.

## Safety and data integrity

BhashaBooks handles business and financial records. The following
principles are important:

-   Never silently save an uncertain voice interpretation.
-   Show the parsed action, product, quantity and amount before
    confirmation.
-   Validate stock availability on the backend before recording a sale.
-   Keep sales, expenses, credit adjustments and repayments correctly
    classified.
-   Do not calculate or display profit unless cost of goods sold and
    relevant expenses are available and the calculation is correct.
-   Protect customer contact details and business records.
-   Use test data in public demos; do not publish real customer or shop
    data.
-   Add authentication, authorization, backups and secure deployment
    configuration before real-world production use.

## Limitations

-   Browser speech-recognition support and language accuracy vary by
    browser, operating system, device and network.
-   All scheduled-language speech entries are unvalidated. A configured
    browser language code does not prove that the browser supports or
    accurately recognizes that language.
-   Automatic UI-language selection uses browser locale preferences; it
    is not automatic spoken-language detection.
-   Interface translations need full coverage checks and native-speaker
    review. Translation alone does not establish speech or parser support.
-   The current command parser uses a small set of phrase markers and is
    unsuitable for unsupervised or ambiguous financial instructions.
-   SQLite is suitable for a local prototype; production deployment may
    require a more robust database and backup strategy.
-   Multilingual speech parsing must be evaluated with real shopkeeper
    vocabulary, accents and code-switching.
-   The prototype is not an accounting, tax, or compliance-certified
    product.
-   A successful local demo does not by itself establish production
    readiness.

## Team

**Team:** VoxNova\
**Project:** BhashaBooks\
**Event:** Scaler × Wispr Hackathon\
**Tagline:** Your business. Your language. Just speak.

------------------------------------------------------------------------

*Built as a hackathon prototype. Features and deployment instructions
should be updated as implementation and testing progress.*
