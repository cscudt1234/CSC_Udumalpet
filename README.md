# CSC Computer Training Institute — Full-Stack Web Application

A modern **White & Blue** animated website for **CSC Computer Training Institute** built with **React (Vite + Framer Motion)**, **Django REST Framework**, and **PostgreSQL**.

## Features

- **Pages**:
  - **Home Page (`/`)**: Animated hero section, prominent **Admission Enquiry** button, highlights, popular courses, 4-step career roadmap, testimonials, and bottom CTA.
  - **About Page (`/about`)**: Institute history, mission & vision, expert faculty, and modern lab infrastructure.
  - **Course List Page (`/courses`)**: Live search + category filters (`Diploma & Office`, `Web & Full Stack`, `Programming`, `Accounting & Tally`, `Data & AI`, `Design & Multimedia`).
  - **Course Detail Page (`/courses/:slug`)**: Full course overview, interactive syllabus accordion, fee, eligibility, career roles, and course-specific **Enquire** button.
  - **Contact Us Page (`/contact`)**: Campus details and contact form backed by PostgreSQL + email notifications.
- **Admission Enquiry Modal & Email Sending**:
  - Clicking **Admission Enquiry** on the Home Page (or Navbar / Course pages) opens an animated form modal.
  - Submitting saves the student enquiry to **PostgreSQL** (`institute_admissionenquiry`) and sends HTML + plain-text emails to both the institute admin email (`INSTITUTE_ADMIN_EMAIL`) and the student's email address.

---

## 1. Backend Setup (Django + PostgreSQL + Email)

```powershell
cd backend
copy .env.example .env
```

Edit `backend\.env` with your PostgreSQL and SMTP credentials:

```env
DB_NAME=csc_institute
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
USE_SQLITE_FALLBACK=False

# Gmail SMTP example (use a Google App Password)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-institute-email@gmail.com
EMAIL_HOST_PASSWORD=your-16-char-app-password
DEFAULT_FROM_EMAIL=CSC Computer Training Institute <your-institute-email@gmail.com>
INSTITUTE_ADMIN_EMAIL=admissions@cscinstitute.in
```

> **Note:** If `EMAIL_HOST_USER` and `EMAIL_HOST_PASSWORD` are left blank during local development, Django automatically logs every outgoing email as `.eml` files inside `backend/sent_emails/` so nothing fails while testing.

Create the PostgreSQL database (`csc_institute`) in `psql` or pgAdmin, then run:

```powershell
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py seed_courses
.\venv\Scripts\python.exe manage.py runserver
```

The Django API runs at `http://127.0.0.1:8000/api/`.

---

## 2. Frontend Setup (React + Vite)

In a second terminal:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173` in your browser. Vite automatically proxies `/api/*` requests to `http://127.0.0.1:8000`.
