# Subscription Plans & AI Credits

SleekDesk offers transparent global USD pricing alongside India Purchasing Power Parity (PPP) INR pricing. Every account starts on **Starter** with no credit card required.

## Plan Comparison

| Feature / Limit | Starter | Pro | Studio |
| --- | --- | --- | --- |
| **USD Pricing** | **$0** / forever | **$19**/mo or **$180**/yr | **$49**/mo or **$468**/yr |
| **INR Pricing (PPP)** | **₹0** / forever | **₹499**/mo or **₹4,990**/yr | **₹1,299**/mo or **₹12,990**/yr |
| **Team Seats** | Up to 5 | Up to 10 | Up to 50 |
| **Active Clients** | Up to 5 | Unlimited | Unlimited |
| **Invoices / Month** | Up to 5 | Unlimited | Unlimited |
| **Published Services** | Up to 3 | Unlimited | Unlimited |
| **Portfolio Items** | Up to 5 | Unlimited | Unlimited |
| **Monthly AI Credits** | 5 / month | 100 / month | 500 / month |
| **White-Label (Hide SleekDesk Badge)** | — | Included | Included |
| **E-Signatures, Gateways & Reminders** | — | Included | Included |
| **Custom Studio Domain** | — | — | Included |
| **REST API v1, Webhooks & Audit Logs** | — | — | Included |
| **Google Calendar Two-Way Sync** | — | — | Included |

## AI Credit Top-Up Packs & BYOK

- **AI Credit Top-Up Packs:** Need extra AI Proposal Writer or Contract Risk Scanner runs? Purchase **+50 bonus AI credits** for **$9 USD** or **₹299 INR** under **Plan & AI** (`/billings/plan`).
- **Bring Your Own Key (BYOK):** Workspace Owners can configure their own OpenAI-compatible provider, API key (stored encrypted), endpoint URL, and model name under **Plan & AI** (`/billings/plan`).

## Managing Subscriptions

1. Open **Billings → Plan & AI** (`/billings/plan`) in the web app.
2. Toggle **USD ($)** or **INR (₹)** and **Monthly** or **Yearly** billing.
3. Click **Upgrade** to check out via Stripe (USD) or Razorpay (INR).
4. You can cancel anytime from the same page; your existing data remains accessible on the **Starter** tier.

::: info Platform Admin Feature Toggles
Platform administrators can enable or pause **Plan & AI Billing** (`plans_billing`), **AI Copilot & Contract Scanner** (`ai_copilot`), individual plan tiers (`starter`, `pro`, `studio`), and top-up packs from `/admin`. When `plans_billing` is disabled, the **Plan & AI** navigation tab and pricing showcase are hidden cleanly.
:::
