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

## Production layout

- Frontend: Vercel project rooted at `frontend/lms-saas`.
- API: Render web service configured by the repository-level `render.yaml`.
- Database: MongoDB Atlas. MongoDB Compass can connect to and inspect the Atlas cluster; it does not host the production database.

Deploy Render first with `MONGODB_URI` and `JWT_SECRET`. Then set `VITE_API_URL` on Vercel to the Render service URL followed by `/api` (for example, `https://your-api.onrender.com/api`). After Vercel provides the site URL, set that origin as Render's `FRONTEND_URL`. Never commit real environment values.

The API currently stores course and assignment uploads on its local filesystem. On a free Render service, uploaded files are temporary and may disappear after a restart or deploy.
