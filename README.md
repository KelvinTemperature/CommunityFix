# CommunityFix

A citizen-powered community issue reporting and resolution platform.

## Overview

CommunityFix enables citizens to report infrastructure problems such as potholes, broken streetlights, flooding, and illegal dumping. Reports are mapped, tracked, and resolved by relevant government agencies through a centralized dashboard.

## Features

- JWT authentication with role-based access (citizen, authority, admin)
- GPS-enabled issue reporting with photo uploads
- Interactive Leaflet map showing all community reports
- Community voting to prioritize high-impact issues
- Authority dashboard with status management and analytics
- Recharts analytics (reports by category, resolution rates)
- Cloudinary media storage
- Responsive design with Tailwind CSS

## Tech Stack

**Backend**
- Django 5 + Django REST Framework
- PostgreSQL
- JWT Auth (djangorestframework-simplejwt)
- Cloudinary (media storage)
- Gunicorn + Nginx (production)

**Frontend**
- React 18 + Vite
- Tailwind CSS v3
- Zustand (state management)
- Axios (HTTP client with JWT interceptors)
- React Leaflet (maps)
- Recharts (analytics)
- React Hot Toast (notifications)

**DevOps**
- AWS EC2 (Ubuntu 24.04)
- Docker Compose (local parity)
- GitHub (version control)

## Project Structure
communityfix/
├── backend/
│   ├── core/          # Django project settings
│   ├── users/         # Custom user model + auth
│   ├── reports/       # Issue reports CRUD
│   ├── votes/         # Community voting
│   ├── agencies/      # Government agencies + status updates
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/       # Axios instance + API helpers
│   │   ├── components/# Reusable UI components
│   │   ├── pages/     # Full page components
│   │   ├── store/     # Zustand state
│   │   └── App.jsx
│   └── package.json
└── docker-compose.yml

## Local Setup

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file in `backend/`:
SECRET_KEY=your-secret-key
DEBUG=True
DB_PASSWORD=yourpassword
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/`:
VITE_API_BASE_URL=http://127.0.0.1:8000/api

```bash
npm run dev
```

Visit `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register/` | Register a new user |
| POST | `/api/users/login/` | Login and get JWT tokens |
| POST | `/api/users/token/refresh/` | Refresh access token |
| GET/PATCH | `/api/users/profile/` | Get or update profile |
| GET/POST | `/api/reports/` | List or create reports |
| GET/PATCH/DELETE | `/api/reports/:id/` | Report detail |
| POST | `/api/votes/:id/toggle/` | Toggle vote on a report |
| GET | `/api/votes/:id/count/` | Get vote count for a report |
| GET/POST | `/api/agencies/` | List or create agencies |
| PATCH | `/api/agencies/reports/:id/status/` | Update report status |

## User Roles

| Role | Permissions |
|------|------------|
| Citizen | Register, submit reports, vote, track status |
| Authority | Everything above + update report status, access admin dashboard |
| Admin | Full access including agency management |

## Deployment

The app is deployed on AWS EC2 with:
- Gunicorn serving the Django app
- Nginx as reverse proxy and static file server
- PostgreSQL on the same instance
- Cloudinary for media files

## License

MIT