# MedAlert — Vercel-Ready Campus Medical Response Platform

A responsive, database-free static web application for campus medical assistance, student request tracking, clinic dispatch, nurse management, and medical equipment tracking. All data is persisted locally in the browser via `localStorage` and remains fully editable with zero backend or database required.

## Deploy to Vercel

Deploy the project root directly to Vercel (Static site, no build command or output directory override needed):
- **`vercel.json`**: Enables `cleanUrls`, disables trailing slashes, and maps friendly paths and legacy `*.php` routes to `*.html`.
- **No Database / Zero Server Dependencies**: Runs entirely in the browser using `localStorage` (`medalert_app_state_v1`), with automatic initial seed data, printable reports, CSV export, and SQL/JSON database export & import.

## Pages & Structure

### Student Portal (No Login Required)
- **`index.html`** / **`mainpage.html`**: Student Health Portal (Hero banner, live response status & timeline, 1-Tap SOS beacon, campus emergency hotlines, and live metrics).
- **`form.html`**: Medical request intake form with sample auto-fill, quick symptom/location chips, **optional Medicine / Equipment Needed** selector, GPS detection, and urgency triage cards.
- **`sent.html`**: Confirmation screen displaying the **assigned tracking code** (with one-click Copy Code), request summary, and live timeline.
- **`track.html`**: Student **Track Request** page to look up any request by its assigned code (e.g. `MA-2026-1051`), inspect real-time progress percentage, step-by-step timeline, assigned nurse info, requested medicine/equipment, clinic notes, and print status.
- **`history.html`**: Searchable, filterable incident history (`All`, `Active`, `High Urgency`, `Completed`) with **Print Report** and **Export CSV**.

### Clinic & Admin Operations (Login Required)
- **`login.html`**: Role-based **Admin Login** (`?role=admin`) and **Nurse / Clinic Staff Login** (`?role=staff`). Students do not need to sign in.
- **`admin-console.html`**: Protected **Admin User Control Center** with 5 tabs: Live Progress Monitor, Manage Nurses & Staff, History Records & Incident Info, Equipment & Medicine Inventory, and Campus User Accounts & Database Backup Controls (**Print Report**, **Export CSV**, **Export SQL Database `.sql`**, **Export/Import JSON Database `.json`**).
- **`admin.html`**: Clinic Dispatch Dashboard (live triage queue, inline status updates, responder dispatch, incident editing & deletion, triage notes, CSV export, SQL DB export for admins, print log, and demo reset).
- **`staff.html`**: Staff & Responder Management (roster filters, duty status updates, add/edit/remove nurses & responders).
- **`equipment.html`**: Medical Tools & Equipment inventory (stock bars, check out/return, supply restock alerts, add/edit/remove equipment).
- **`medalert_landing_page.html`**: Standalone product marketing landing page with an interactive 3-tab preview.

### Assets & Client Logic
- **`css/style.css`**: Responsive styles, design tokens, and `@media print` report formatting.
- **`js/store.js`**: Persistent `localStorage` state engine, seed data, CRUD operations, tracking code lookup, CSV export, and SQL/JSON database export & import.
- **`js/layout.js`**: Shared header, mobile bottom nav, footer, toast notifications, SVG icons, and interactive modals.
- **`js/app.js`**: Page controllers, role-based access gates, and reactive UI rendering.

## Run Locally

Serve the folder with any static HTTP server:
```bash
npx serve .
```
Open `http://localhost:3000/` in your browser.
