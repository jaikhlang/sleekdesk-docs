# Who SleekDesk Is For

SleekDesk is built for independent service providers and small teams who want one unified workspace instead of stitching together separate portfolio builders, proposal tools, e-signature apps, time trackers, and invoicing software.

## Primary Customer Profiles

### 1. Solo Freelancers & Independent Consultants
- **Needs:** Showcase services and past work, respond to client inquiries quickly, send proposals and contracts, track hours, and get paid without chasing overdue invoices.
- **How SleekDesk helps:** Publish a public studio at `/s/{your-slug}`, turn inquiries into projects in one click, send interactive proposals (`/p/{token}`) and e-sign contracts (`/sign/{token}`), and collect payments via Stripe, Razorpay, or UPI QR.

### 2. Creative Studios & Product Boutiques
- **Needs:** A polished branded presence on a custom domain, client-facing milestone approvals, file delivery, and recurring retainers.
- **How SleekDesk helps:** Connect a verified custom domain (`studio.yourdomain.com`), share a branded client portal (`/c/{token}`), configure recurring monthly retainers, and remove SleekDesk branding on Pro/Studio plans.

### 3. Small Agencies & Multi-Member Teams
- **Needs:** Invite collaborators and subcontractors without exposing sensitive financial settings or admin controls to everyone.
- **How SleekDesk helps:** Multi-user **Workspaces** with Role-Based Access Control (RBAC):
  - **Owner:** Full control over workspace, billing plan, BYOK AI keys, team members, and settings.
  - **Admin:** Manage clients, projects, invoices, studio profile, and team invitations.
  - **Member:** Access clients, proposals, and project execution.
  - **Contractor:** Scoped access to assigned projects, tasks, and time tracking only.

### 4. Offline-First & Privacy-Conscious Professionals
- **Needs:** Fast local performance, working on flights/trains without internet, and owning local backups.
- **How SleekDesk helps:** The **SleekDesk Desktop App** runs a local SQLite database on your machine with full functionality offline, plus optional 60-second encrypted cloud sync to `sleekdesk.app` and full JSON backup export/import.

### 5. End Clients (No Account Required)
Your clients never need to register or remember a password. They interact through secure, token-scoped links:
- **Public Studio (`/s/{slug}`):** Browse services, portfolio, and book Discovery Calls.
- **Proposal Link (`/p/{token}`):** Toggle optional items, accept, or decline proposals.
- **Contract Signing (`/sign/{token}`):** Review and sign agreements with full IP/timestamp/SHA-256 audit proof.
- **Invoice Checkout (`/i/{token}`):** View PDF-ready invoices and pay online via Stripe, Razorpay, or UPI.
- **Client Portal (`/c/{token}`):** Track project progress, approve milestones, download deliverables, and post comments.
