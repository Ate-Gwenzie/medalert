# MedAlert Responsive PHP Prototype

A modular, responsive PHP application based on the MedAlert Figma Design System for campus medical assistance and clinic dispatch, fully connected to a MySQL/MariaDB database (`medalert_db`).

## Database Integration (`database.php`)

All data is stored and retrieved live from the database:
- **`database.php`**: Core database connection & data access layer using PHP Data Objects (PDO). Automatically detects your MySQL port (supports both custom port `3308` and default port `3306`).
- **`database.sql`**: Full schema and seed data SQL script. Can be imported directly into phpMyAdmin or MySQL CLI.
- **`includes/database.php`**: Bridge script for includes.

### Relational Schema (`medalert_db`)
1. **`medical_requests`**: Stores incident records (code, student name/phone, concern type, location, urgency, status, eta, timestamps).
2. **`request_timeline`**: Step-by-step progress tracking for each incident (`completed`, `in_progress`, `pending`).
3. **`request_notes`**: Internal & student-visible triage logs and responder notes.
4. **`request_assignments`**: Assigns certified responders (`nurse`, `paramedic`, `physician`, `first_responder`) to active incidents.
5. **`request_status_history`**: Audit trail of incident status transitions.
6. **`responders`**: Medical staff profiles linked to user accounts with badge numbers and availability.
7. **`users`**: Campus accounts (`student`, `nurse`, `clinic_staff`, `admin`).
8. **`notifications`**: Emergency notifications and dispatch alerts.

---

## File Structure

### Standalone Page Endpoints
- **`mainpage.php`** (or `home.php`): Student health portal & main page (Hero banner, live request status, 1-tap SOS CTA, 3 feature benefits, campus emergency hotlines, and statistics).
- **`form.php`**: Medical request intake form (symptoms, building/room location, urgency selection, and guidance cards).
- **`sent.php`**: Request submitted confirmation screen with live timeline tracking.
- **`history.php`**: Student incident records with status filters (All, Ongoing, Completed, High Urgency) and search.
- **`admin.php`**: Desktop clinic dispatch dashboard with incident triage queue, responder assignment, triage notes, and CSV export.
- **`login.php`**: Campus user sign-in and authentication screen.
- **`index.php`**: Main entry router supporting both `?view=` query parameters and default routing to `mainpage.php`.

### View Templates (`views/`)
- `views/mainpage.php`: View template for the student main page.
- `views/form.php`: View template for the intake request form.
- `views/sent.php`: View template for the confirmation screen.
- `views/history.php`: View template for the incident records list.
- `views/admin.php`: View template for the clinic dispatch dashboard.
- `views/login.php`: View template for the sign-in screen.

### Layout & Backend Components (`includes/`)
- `includes/init.php`: Central state initialization, database querying, active counts, and data prep.
- `includes/actions.php`: Database-driven POST handlers for creating requests, quick SOS, status updates, responder assignments, notes, and cancellation.
- `includes/functions.php`: Helper functions (`h()`, `statusClass()`, `urgencyClass()`, `badge()`).
- `includes/header.php`: Document head, CSS link, and top navigation bar.
- `includes/footer.php`: Document footer and JavaScript script tags.
- `includes/mobile_nav.php`: Responsive mobile bottom navigation bar.
- `includes/modals.php`: Incident details, Emergency hotlines, 1-Tap SOS, Assign responder, Triage note, and Cancel modals.
- `includes/toast.php`: Real-time feedback toast notification system.

### Assets
- **`css/style.css`**: Complete responsive styles and Figma design tokens.
- **`js/app.js`**: Client-side interactive controllers, modal management, filtering, and form auto-fill helpers.

---

## Run Locally (XAMPP or PHP CLI)

### In XAMPP:
1. Start Apache and MySQL in your XAMPP Control Panel.
2. Open in your browser:
   - `http://localhost/medalert_php/mainpage.php` or `http://localhost/medalert_php/`

### Using PHP Built-in Server:
```bash
php -S localhost:8000
```
Open `http://localhost:8000/mainpage.php` or `http://localhost:8000/`.
