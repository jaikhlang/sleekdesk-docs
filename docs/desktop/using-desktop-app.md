# Using the SleekDesk Desktop App

The **SleekDesk Desktop App** packages the full SleekDesk workspace in a fast, native desktop shell (built with **Tauri v2** + **Rust** + **SQLite**), allowing you to work completely offline and sync seamlessly with `sleekdesk.app`.

## 1. Installation

Download the latest installer for your operating system from [sleekdesk.app](https://sleekdesk.app):
- **Windows:** `sleekdesk-windows-x64-setup.exe` (NSIS installer for Windows 10/11 x64)
- **Linux:** `sleekdesk-linux-x86_64.AppImage`
- **macOS:** `sleekdesk-macos-universal.dmg` (Apple Silicon & Intel, when published)

## 2. First Launch & Workspace Pairing

On first launch, SleekDesk starts an embedded local server on `127.0.0.1` backed by a local SQLite database (`database.sqlite` in your OS app data directory).

You can:
- **Connect your `sleekdesk.app` account:** Click **Connect sleekdesk.app** to open your browser, authorize the desktop pairing token (`/desktop/authorize`), and pull your cloud workspace, plan entitlements, clients, projects, and invoices locally.
- **Work Offline:** Once paired (or in local workspace mode), all CRUD operations—creating invoices, logging time, tracking expenses, generating PDFs—work offline with zero network dependency.

## 3. Window Controls, System Tray & Quick Capture

- **Frameless Title Bar:** Drag the top bar to move the window, double-click to maximize/restore, or use the **Minimize**, **Maximize/Restore**, and **Close** buttons on the top right.
- **System Tray Menu:** Right-click the SleekDesk tray icon for instant actions:
  - **Open sleekdesk**
  - **Start / Stop Timer** (toggles your active project timer directly from the tray)
  - **Quick Capture**
  - **New Invoice** / **New Client** / **Backup & Sync**
  - **Quit sleekdesk**
- **Quick Capture Window:** Use the tray menu or global shortcut to open a compact floating **Quick Capture** window (`/quick-capture`) to start a timer, log an expense, or add a task in seconds without switching context.

## 4. Native PDFs, File Exports & Auto-Updates

- **PDF Viewer & Save Dialogs:** Downloading any invoice, proposal, or contract PDF opens a native OS save dialog or launches your system PDF viewer directly.
- **Automatic Updates:** SleekDesk checks for signed releases from `https://s3.sleekdesk.app/desktop/latest.json` and lets you update in-app when a new version is available.
