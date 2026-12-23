# How to Create & Publish Your Studio

Your SleekDesk Studio is a public-facing website for your freelance practice or agency, hosted at `https://sleekdesk.app/s/{your-slug}` (or on your own custom domain).

## Step 1: Configure Your Business Identity & Studio Slug

1. Sign in to SleekDesk and open **Billings → Settings** (`/billings/settings`).
2. Fill in your **Business Name**, **Designation** (e.g., *Product Design Studio*), **Email**, **Phone**, and optional tax/bank details (kept private on your public pages).
3. Under **Public Studio Profile**, set:
   - **Studio Slug** (e.g., `northbound` → `sleekdesk.app/s/northbound`)
   - **Headline** & **Bio**
   - **Availability Status** (`Available`, `Limited`, or `Booked`)
   - **Public Contact Email**, **Website**, **GitHub**, and **LinkedIn** URLs
   - Toggle **Enable Public Showcase** on.
4. Click **Save Settings**.

## Step 2: Publish Your Services

1. Switch to **Studio → Services** (`/studio/services`).
2. Click **Add Service** and enter:
   - **Title** & **Tagline**
   - **Pricing Type** (`Fixed`, `Hourly`, or `Custom`) and **Starting Price**
   - **Estimated Duration** and **Deliverables** list
   - Toggle **Published** (and optionally **Featured**).
3. Your services immediately appear on `/s/{slug}/services` and your studio overview.

## Step 3: Add Portfolio Case Studies

1. Open **Studio → Portfolio** (`/studio/portfolio`) and click **New Portfolio Item**.
2. Upload a **Cover Image**, add **Client Name**, **Category**, **Summary**, **Challenge / Solution / Outcome**, and an optional **Live URL**.
3. Publish it so prospective clients can browse `/s/{slug}/portfolio/{item-slug}`.

## Step 4: Set Up Discovery Call Booking

1. Open **Studio → Bookings** (`/studio/bookings`).
2. Configure your **Weekly Availability Rules** (days of the week, start/end times, slot duration, and timezone).
3. *(Optional on Studio plan)* Connect **Google Calendar** via OAuth so busy times are blocked automatically and booked calls create calendar events.
4. Visitors can now book directly at `/s/{slug}/book`. Every booking creates an **Inquiry** in `/studio/inquiries` and triggers an in-app notification.

## Step 5: Collect Client Testimonials

1. Open **Studio → Testimonials** (`/studio/testimonials`).
2. Generate a feedback link (`/t/{token}`) to send to a happy client, or add an approved quote directly.
3. Published testimonials appear on your studio overview page.

## Step 6: Connect a Custom Domain (Studio Plan)

1. In **Billings → Settings**, enter your custom hostname (e.g., `studio.yourdomain.com`).
2. Add a `CNAME` DNS record at your DNS provider pointing `studio.yourdomain.com` to `sleekdesk.app`.
3. Click **Verify Domain**. Once verified, your studio overview, services, portfolio, and booking pages load directly at your custom domain.
