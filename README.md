# NetTech India CMS

A full-stack **Content / Coaching Management System (CMS)** built with **Django + Django REST Framework** on the backend and **React + Vite** on the frontend.

---

## Tech Stack

### Backend
- **Python / Django** (`Django 6.1.4`)
- **Django REST Framework** (`3.18.3`)
- **JWT Authentication** (`djangorestframework_simplejwt 5.5.1`)
- **CORS** (`django-cors-headers 4.9.0`)
- **Database:** SQLite (`db.sqlite3` for local development)

### Frontend
- **React** (`19.x`) with **Vite** (`8.x`)
- **Routing:** `react-router-dom`
- **Data Fetching & State:** `@tanstack/react-query`, `axios`
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Charts:** `recharts`

---

## Project Structure

```text
CMS/
├── backend/
│   ├── apps/
│   │   ├── accounts/        # Authentication & user accounts
│   │   ├── assessments/     # Tests, quizzes, and evaluations
│   │   ├── attendance/      # Student/staff attendance tracking
│   │   ├── batches/         # Batch management
│   │   ├── branches/        # Branch/center management
│   │   ├── common/          # Shared utilities & base views
│   │   ├── courses/         # Course catalog & curriculum
│   │   ├── employees/       # Staff & faculty records
│   │   ├── fees/            # Fee structure & payments
│   │   ├── hr/              # HR operations
│   │   ├── leads/           # Lead & enquiry management
│   │   ├── notifications/   # Alerts & notifications
│   │   ├── progress/        # Student progress tracking
│   │   ├── reports/         # Analytics & reporting
│   │   └── students/        # Student profiles & enrollments
│   ├── config/              # Project configuration
│   ├── media/               # Uploaded media files
│   ├── requirements.txt     # Python dependencies
│   ├── settings.py          # Django settings
│   └── urls.py              # Root URL routing
├── frontend/
│   ├── public/              # Static public assets
│   ├── src/
│   │   ├── api/             # API client & endpoints
│   │   ├── app/             # App setup & providers
│   │   ├── components/      # Reusable UI components
│   │   ├── constants/       # App constants
│   │   ├── features/        # Feature modules
│   │   ├── hooks/           # Custom React hooks
│   │   ├── layouts/         # Page layouts
│   │   ├── routes/          # Route definitions
│   │   ├── utils/           # Helper functions
│   │   └── main.jsx         # Entry point
│   ├── .env.example         # Example environment variables
│   ├── package.json         # Node dependencies & scripts
│   └── vite.config.js       # Vite configuration
├── design/                  # UI/UX design references
├── manage.py                # Django CLI entry point
├── Nettech_India_CMS_Project_Documentation.pdf
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites
- **Python** 3.10+
- **Node.js** 18+ and **npm**

### 1. Backend Setup

```bash
# From the repository root (CMS/)
python -m venv backend/venv

# Activate virtual environment
# Windows (PowerShell):
.\backend\venv\Scripts\Activate.ps1
# macOS / Linux:
# source backend/venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Apply database migrations
python manage.py migrate

# (Optional) Create an admin superuser
python manage.py createsuperuser

# Run the development server
python manage.py runserver
```

The backend API will be available at `http://127.0.0.1:8000/` (and `/api/v1/`, `/admin/`).

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables (copy .env.example to .env if needed)
cp .env.example .env

# Start the development server
npm run dev
```

### Frontend Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Build for production (`frontend/dist/`)
- `npm run preview` — Preview production build locally

---

## Documentation
See [Nettech_India_CMS_Project_Documentation.pdf](Nettech_India_CMS_Project_Documentation.pdf) for detailed project specifications.
