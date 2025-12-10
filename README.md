# Daily Focus Tracker

A small full-stack app to track your daily focus tasks.

- **Backend:** Node.js, Express, TypeScript, in-memory storage
- **Frontend:** React, Vite, TypeScript, Axios
- **Status:** Minimal but complete end-to-end version

---

## Features

- Add a focus task for today
- See a list of all tasks
- Mark tasks as completed / not completed
- Delete tasks
- Summary: `X of Y tasks completed`

---

## Tech Stack

### Backend

- Node.js
- Express
- TypeScript
- CORS
- In-memory store (no database, for simplicity)

Main endpoints:

- `GET /api/tasks` – list all tasks
- `POST /api/tasks` – create a new task
- `PATCH /api/tasks/:id/toggle` – toggle completion
- `DELETE /api/tasks/:id` – delete a task
- `GET /api/health` – health check

### Frontend

- React (with Vite)
- TypeScript
- Axios for HTTP
- Simple CSS (no big UI library)

The frontend uses an environment variable:

- `VITE_API_BASE_URL` – base URL of the backend API


