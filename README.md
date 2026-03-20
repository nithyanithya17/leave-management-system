# Leave Management System (Technical Assessment)

A full-stack Leave Management System for ABC Company built for the Software Engineer Intern assessment.

## Overview

This project digitizes internal leave handling with a clean and practical workflow:

- Employee registration and listing
- Leave request submission
- Manager approval/rejection of leave requests
- Dashboard summary for leave status
- Responsive UI for desktop, tablet, and mobile

The implementation is intentionally simple and production-oriented without unnecessary complexity.

## Tech Stack

- Backend: Go, Gin, GORM
- Database: PostgreSQL
- Frontend: React (Vite), Axios, Tailwind CSS

## Architecture

- `backend/`: REST API + database models + business logic
- `frontend/`: Single-page React app with tab-based workflow

Backend flow:
1. Request enters Gin route
2. Controller validates payload
3. GORM performs DB operations
4. JSON response returned to client

## Database Design

### Table: `employees`
- `id` (PK)
- `name`
- `email` (unique)
- `role` (`employee` or `manager`)
- `created_at`
- `updated_at`

### Table: `leaves`
- `id` (PK)
- `employee_id` (FK -> employees.id)
- `start_date`
- `end_date`
- `reason`
- `status` (`pending`, `approved`, `rejected`)
- `created_at`
- `updated_at`

## API Endpoints

### Health
- `GET /health`

### Employees
- `POST /employees`
- `GET /employees`

### Leaves
- `POST /leaves`
- `GET /leaves`
- `PUT /leaves/:id/approve`
- `PUT /leaves/:id/reject`

### Dashboard
- `GET /dashboard/summary`

## Run Guide

## 1) Prerequisites

- Go 1.22+
- Node.js 18+
- PostgreSQL 14+

## 2) Database Setup

1. Create database:
   - Run SQL in `backend/init.sql`
2. Update env variables:
   - Copy `backend/.env.example` values into your environment

Example PowerShell environment setup:

```powershell
$env:DB_HOST="localhost"
$env:DB_PORT="5432"
$env:DB_USER="postgres"
$env:DB_PASSWORD="postgres"
$env:DB_NAME="leave_management"
$env:DB_SSLMODE="disable"
```

## 3) Backend Setup

```powershell
cd backend
go mod tidy
go run .
```

Backend runs at `http://localhost:8080`.

## 4) Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

If needed, set API URL:

```powershell
$env:VITE_API_URL="http://localhost:8080"
```

## Sample API Payloads

Create employee:

```json
{
  "name": "Ravi Kumar",
  "email": "ravi@abc.com",
  "role": "employee"
}
```

Create leave:

```json
{
  "employee_id": 1,
  "start_date": "2026-03-20",
  "end_date": "2026-03-22",
  "reason": "Family event"
}
```

## UI Screens Included

- Dashboard
- Employee Management
- Apply Leave
- Leave Requests (Manager approval/rejection)

## Validation and Error Handling

- Required fields validated on API layer and UI forms
- Leave date validation: `end_date` cannot be before `start_date`
- Role validation: only `employee` and `manager`
- User-friendly messages for success/failure actions

## Responsiveness

The UI is responsive using Tailwind breakpoints and adapts across:
- Mobile
- Tablet
- Desktop

## Submission Checklist

- [x] Source code (backend + frontend + SQL script)
- [x] Project run guide (`README.md`)
- [ ] Screen recording (5-10 minutes) OR documentation with screenshots

## Suggested Explanation Flow (Video/Doc)

1. Problem and architecture (1 min)
2. Database schema (1 min)
3. API walkthrough in Postman (2 min)
4. Frontend feature demo (2-3 min)
5. Design decisions and tradeoffs (1 min)
