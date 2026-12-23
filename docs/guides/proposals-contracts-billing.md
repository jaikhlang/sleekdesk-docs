# Proposals, Contracts, Invoicing, Expenses & Tax Reports

## 1. Proposals & Quotations (`/billings/proposals`)

1. Create a proposal with a client, currency, valid-until date, and itemized scope.
2. Mark add-on items as **Optional** so clients can toggle them on/off before accepting.
3. Share the public proposal link (`/p/{token}`) or download a crisp PDF.
4. SleekDesk tracks when the client views the proposal. Once accepted, click **Convert to Project & Invoice** to spin up a Project and Deposit Invoice in one click.

## 2. Contracts & E-Signatures (`/billings/contracts`)

1. Create reusable **Contract Templates** (`/billings/contracts/templates`) using merge variables such as `{{client_name}}`, `{{project_title}}`, and `{{business_name}}`.
2. Generate a contract for a client/project and send the public signing URL (`/sign/{token}`).
3. When the client signs, SleekDesk records their signature, timestamp, IP address, user-agent, and computes a **SHA-256 tamper-evident hash**.
4. Signed contracts become immutable and can be exported as a signed PDF.

## 3. Invoices, Payments & Recurring Retainers (`/billings`)

- **Invoices:** Create multi-currency invoices with line items, taxes, SAC codes, place of supply, notes, and PDF export.
- **Public Checkout (`/i/{token}`):** Share the invoice link so clients can pay online via **Stripe**, **Razorpay**, or **UPI QR** (configured under **Settings → Payment Gateways**).
- **Partial Payments:** Record partial or full payments manually or automatically via HMAC-verified Stripe/Razorpay webhooks; status transitions (`Draft` → `Sent` → `Partial` → `Paid` / `Overdue`) update automatically.
- **Automated Reminders:** Configure upcoming and overdue reminder schedules in **Settings** (`ReminderLog` prevents duplicate sends).
- **Recurring Retainers (`/billings/recurring`):** Set up weekly, monthly, quarterly, or yearly recurring invoice schedules that automatically generate and send invoices.

## 4. Expenses & Multi-Currency FX (`/billings/expenses`)

- Record expenses by category, currency, FX exchange rate (to compute base-currency totals), and upload a receipt file.
- Mark client-reimbursable expenses as **Billable**, then click **Bill Unbilled Expenses** to pass them straight onto an invoice without double-billing.

## 5. Financial & Tax Reports (`/billings/reports`)

View real-time business analytics and export accountant-ready reports:
- **P&L Summary & Monthly Breakdown:** Base-currency revenue vs. expenses and net profit.
- **Accounts Receivable (AR) Aging:** Unpaid invoices grouped by overdue buckets.
- **Project Profitability:** Revenue minus logged expenses per project.
- **Section 44ADA Presumptive Tax Estimate** (India freelancers/professionals).
- **CSV Exports:** Download **Tax Summary CSV** (`/billings/reports/tax.csv`) and **GSTR-1 CSV** (`/billings/reports/gstr1.csv`).
