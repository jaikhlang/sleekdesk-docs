# Workspaces, AI Copilot, Free Tools & Developer API

## 1. Workspaces & Team RBAC (`/workspaces`)

- Create multiple **Workspaces** (for example, your solo practice and a separate agency entity) and switch between them from the top bar.
- Invite teammates by email (`/workspaces/invitations`) and assign roles:
  - **Owner:** Billing plan, BYOK AI keys, workspace deletion, full access.
  - **Admin:** Studio, clients, projects, invoices, and member management.
  - **Member:** Clients, proposals, and project delivery.
  - **Contractor:** Assigned projects, tasks, and time entries only.
- **Notifications (`/notifications`):** Real-time alerts for new inquiries, bookings, milestone approvals, contract signatures, and invoice payments.

## 2. AI Copilot (Proposal Writer & Contract Risk Scanner)

When enabled by the platform administrator:
- **AI Proposal Writer:** On `/billings/proposals/create`, enter short bullet notes (e.g., *"4-week SaaS MVP + Stripe"*) and click **Draft with AI** to generate structured scope and line items.
- **AI Contract Risk Scanner (`/billings/ai/contract-scanner`):** Paste contract text or upload `.txt`, `.md`, `.pdf`, or `.docx` agreements to scan for risky clauses and liability gaps. PII is scrubbed before AI requests, and usage is metered against your workspace's monthly/bonus AI credits (or your own BYOK key).

## 3. Public Free Tools (`/tools`)

SleekDesk includes unauthenticated utilities anyone can use without signing up:
- **Free Invoice Generator** (`/tools/invoice-generator`)
- **Free Contract Checker** (`/tools/contract-checker`)
- **Freelance Rate Calculator** (`/tools/rate-calculator`)

## 4. REST API v1, Webhooks & Audit Logs (`/billings/developers`)

Available on the **Studio** plan:
- **API Tokens:** Generate Bearer tokens for `/api/v1/*` endpoints (clients, projects, tasks, invoices, proposals, time entries, expenses, notifications, devices).
- **OpenAPI Spec:** Machine-readable schema available at `/api/v1/openapi.json`.
- **Webhooks:** Subscribe to workspace events with HMAC-SHA256 signed payloads, test delivery button, and automatic retries.
- **Audit Logs (`/billings/audit-logs`):** Immutable activity trail with CSV export (`/billings/audit-logs.csv`).
- **Affiliate Program (`/billings/referrals`):** Share your referral link to earn 20% recurring commissions.
