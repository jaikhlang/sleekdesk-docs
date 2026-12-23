# Clients, Projects, Time Tracking & Client Portal

## 1. Managing Clients & Inquiries

- **Clients (`/billings/clients`):** Store client contact details, organization, tax/PAN, bank details, logo, and internal notes. You can also **Quick Add** a client inline while creating a proposal, contract, or invoice. Deleted clients go to trash and can be restored anytime.
- **Inquiries (`/studio/inquiries`):** Every inquiry submitted on your public studio or via Discovery Call booking appears here. Click **Convert to Project** to automatically create a Client record (if new) and a linked Project.

## 2. Projects, Milestones & Tasks

Open **Studio → Projects** (`/projects`) to manage active work:
- **Billing Type:** Choose `Fixed` (budget-based) or `Hourly` (hourly rate).
- **Milestones:** Break a project into deliverables with due dates and amounts. You can convert a milestone directly into an invoice or request client approval.
- **Tasks:** Track work items with status, priority, due dates, and team member assignments.
- **Files & Comments:** Upload deliverables to private project storage and collaborate via threaded project/milestone comments.

## 3. Time Tracking & 1-Click Billing

Inside any project (`/projects/{id}`):
1. Click **Start Timer** on a task or project to track time live, or add a manual **Time Entry** with duration and description.
2. Mark entries as **Billable**.
3. Click **Bill Unbilled Time** to automatically bundle unbilled billable hours into a draft **Invoice** with calculated line items, marking those entries as billed so they are never double-billed.

## 4. Client Portal (`/c/{token}`)

Give clients a single passwordless workspace link without creating an account for them:
1. Open a client (`/billings/clients/{id}`) and click **Generate Portal Link**.
2. Share the `/c/{token}` URL with your client (you can revoke tokens anytime).
3. In the Client Portal, your client can:
   - View active projects and milestone progress
   - **Approve** or request changes on milestones
   - Download shared **Project Files**
   - Post **Comments**
   - View and pay linked **Invoices**
