# Features & Data Models

SleekDesk shares a unified Rust + Inertia/React architecture across both **SleekDesk Web (`sleekdesk.app`)** and **SleekDesk Desktop**.

## Web vs. Desktop Feature Matrix

| Capability | Web (`sleekdesk.app`) | Desktop App | Notes |
| --- | :---: | :---: | --- |
| Studio Showcase, Services, Portfolio & Booking | Yes | Local preview + sync | Public URLs (`sleekdesk.app/s/{slug}`) are served by Web |
| Clients, Inquiries & Client Portal (`/c/{token}`) | Yes | Yes (synced) | Portal tokens are shared from Web |
| Projects, Milestones, Tasks, Files & Time Tracking | Yes | Yes | Full offline support on Desktop |
| Proposals (`/p/{token}`) & Contracts (`/sign/{token}`) | Yes | Yes | PDF generation via built-in `fagus` engine |
| Invoices, Payments, Recurring & Reminders | Yes | Yes | Online gateway checkout runs on Web |
| Expenses, Multi-Currency FX & Tax/GSTR-1 Reports | Yes | Yes | CSV exports & native save dialog on Desktop |
| Workspaces, Team RBAC & Notifications | Yes | Yes | Entitlements & seats sync from Web |
| AI Proposal Writer & Contract Risk Scanner | Disabled | Disabled | Currently paused by platform configuration |
| REST API v1 (`/api/v1/*`) & Webhooks | Yes | Synced | Cloud API endpoints served by Web |
| Offline SQLite, Tray Shortcuts & Quick Capture | — | Yes | Desktop-exclusive native shell |
| 60s Background Cloud Sync & Conflict Resolution | Sync Server | Sync Client | Bi-directional `sync_id` merge |

---

## Core Modules & Data Models

### Studio, Growth & Public Presence
- **`Setting` (`PublicStudioProfile`):** Business identity, tax/GST/PAN/Udyam/bank details, `studio_slug`, custom domain + verification status, theme/paper preferences, and public bio/social links.
- **`Service`:** Published service packages with pricing type (`fixed`, `hourly`, `custom`), deliverables, estimated duration, and featured flag.
- **`PortfolioItem`:** Case studies with cover image, client name, category, summary, challenge/solution/outcome, live URL, and slug.
- **`Inquiry`:** Inbound leads from the studio contact form or Discovery Call bookings, convertible into a Client + Project.
- **`AvailabilityRule` & `CalendarConnection`:** Weekly availability windows and Google Calendar OAuth integration for Discovery Call slots.
- **`Booking`:** Scheduled client Discovery Calls with timezone, status, and linked inquiry.
- **`Testimonial`:** Verified client quotes collected via `/t/{token}` and displayed on the public studio.

### Clients, Projects & Delivery
- **`Client`:** CRM records with organization, tax/PAN/bank details, logo, notes, and soft-delete/restore.
- **`ClientPortalToken`:** Revocable token granting passwordless access to `/c/{token}`.
- **`Project` & `ProjectMilestone`:** Fixed or hourly projects with budgets, dates, and client-approvable milestones.
- **`Task`:** Project tasks with priority, status, due date, and assignee.
- **`TimeEntry`:** Running or manual time logs with billable flag and 1-click conversion into invoice line items.
- **`ProjectFile` & `Comment`:** Deliverables uploaded to private storage and threaded discussions on projects/milestones.

### Proposals, Contracts & Finance
- **`Proposal` & `ProposalItem`:** Itemized quotes with optional add-on line items, client acceptance/decline tracking, PDF export, and 1-click conversion into a Project + Deposit Invoice.
- **`Contract` & `ContractTemplate`:** Reusable templates with merge variables (`{{client_name}}`, `{{project_title}}`, etc.), e-signature capture, SHA-256 tamper-evident hash, and signed PDF export.
- **`Invoice` & `LineItem`:** Multi-currency invoices with tax modes, SAC codes, place of supply, FX exchange rates, and public payment links.
- **`Payment` & `GatewayConnection`:** Partial/full payments and Stripe / Razorpay / UPI VPA integrations with HMAC webhook verification.
- **`RecurringInvoice` & `ReminderLog`:** Automated recurring retainer schedules and idempotent overdue/upcoming invoice reminders.
- **`Expense`:** Business & billable expenses with category, receipt upload, FX rate, base-currency calculation, and 1-click pass-through onto invoices.

### Teams, Governance, Developers & Sync
- **`Workspace` & `WorkspaceMember`:** Multi-tenant workspaces with role-based permissions (`owner`, `admin`, `member`, `contractor`) and invitations.
- **`Notification`:** In-app activity notifications for bookings, approvals, signatures, and payments.
- **`Subscription`:** SaaS plan tier (`starter`, `pro`, `studio`), billing interval, and Stripe/Razorpay subscription state.
- **`AiUsageLedger` & `AiCreditPurchase`:** *(Currently disabled)* Credit metering and top-up records when AI features are enabled.
- **`ApiToken`, `WebhookEndpoint` & `AuditLog`:** Bearer API v1 access, HMAC-signed outgoing webhooks with retries, and CSV-exportable audit logs.
- **`SyncToken`, `SyncConflict` & `MobileDevice`:** Desktop pairing tokens, merge conflict records, and companion device registrations.
- **`AffiliateCommission`:** 20% recurring referral tracking.
