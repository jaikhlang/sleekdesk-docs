# How Cloud Sync & Backups Work

SleekDesk Desktop uses **incremental bi-directional sync** to keep your local SQLite database synchronized with `sleekdesk.app`.

## 1. Pairing Your Desktop App

1. In the desktop app sidebar footer (or **Billings → Backup & Sync** at `/billings/portability`), click **Connect sleekdesk.app**.
2. Your browser opens `https://sleekdesk.app/desktop/authorize`.
3. Sign in (if needed) and click **Authorize Desktop App**.
4. `sleekdesk.app` generates a scoped `SyncToken` and redirects back to the desktop app's local callback listener. The token is saved securely in your local app data directory (`.sync_token`), and your workspace config (`sync.json`) is linked.

::: tip Revoking Access
You can revoke any paired desktop device anytime from **Billings → Settings** (`/billings/settings`) in the web app, or click **Disconnect** in the desktop app.
:::

## 2. How Sync Runs (Automatic & Manual)

- **Startup Sync:** When you open the desktop app while connected, it runs an initial sync automatically.
- **Background Interval:** While the app is open and cloud sync is enabled, SleekDesk automatically syncs **every 60 seconds** (`tokio::time::interval(60s)`).
- **Manual Sync:** Click the **Sync** button in the desktop sidebar footer (or **Sync Now** under **Backup & Sync**) anytime. The footer displays the exact **date and time** of your last successful sync.

## 3. Merge Strategy & Conflict Resolution

Every synced entity (settings, clients, services, projects, milestones, tasks, time entries, project files, inquiries, proposals, contracts, templates, invoices, payments, expenses) carries a stable UUID **`sync_id`** and **`updated_at`** timestamp:

1. **Pull:** The desktop app fetches remote changes modified since your last sync cursor (`/api/sync/pull?since=...`), applies non-conflicting updates locally, and updates workspace plan entitlements and AI credit balances.
2. **Push:** Local changes snapshotted before the pull are sent to `/api/sync/push` so pulled records are never echoed back.
3. **Conflicts:** If the same record was edited both locally and in the cloud since the last sync, SleekDesk logs a **`SyncConflict`** instead of silently overwriting your work. You'll see a badge in the sidebar and can choose **Keep Local** or **Keep Cloud** under **Billings → Backup & Sync** (`/billings/portability`).

## 4. Full JSON Backup Export & Import

Even if you don't use cloud sync, you can export your entire workspace at any time:
1. Go to **Billings → Backup & Sync** (`/billings/portability`).
2. Click **Export JSON Backup** (`/billings/portability/export`) to save a complete workspace snapshot (including logo assets).
3. Use **Import JSON Backup** (`/billings/portability/import`) on another machine or fresh install to restore your data.
