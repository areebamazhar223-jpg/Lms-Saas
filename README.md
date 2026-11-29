# LearnSmart LMS

LearnSmart is a learning management system built with React, Vite, Express, and MongoDB. It includes student, instructor, and administrator workflows for courses, lessons, quizzes, assignments, payments, and certificates.

## Repository layout

```text
backend/                 Express API, data models, routes, and services
frontend/lms-saas/       React and Vite web application
```

## Local development

Requirements: Node.js 18 or newer, npm, and a MongoDB connection.

### Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

Set `MONGODB_URI`, `JWT_SECRET`, and any optional service credentials in `backend/.env` before starting the API. The development server runs on port 5000 by default.

### Frontend

In a second terminal:

```powershell
cd frontend/lms-saas
npm install
Copy-Item .env.example .env
npm run dev
```

Set the frontend API URL in `frontend/lms-saas/.env` when it differs from the local default. Vite prints the local URL when it starts.

## Useful commands

| Location | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API with file watching |
| `backend` | `npm run seed:admin` | Create the initial administrator |
| `frontend/lms-saas` | `npm run dev` | Start the Vite development server |
| `frontend/lms-saas` | `npm run build` | Build the frontend |
| `frontend/lms-saas` | `npm run lint` | Lint frontend source |

Environment files, dependencies, logs, and build output are local runtime files and should not be committed.
