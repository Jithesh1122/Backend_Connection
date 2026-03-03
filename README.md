# Task Progress Tracker (React + Express)

This mini project demonstrates frontend-backend connection using a simple task tracker.

## Features
- Add task (`title`, `category`)
- List all tasks
- Toggle task status (`pending` <-> `done`)
- Delete task

## Tech
- Frontend: React + Vite + TypeScript
- Backend: Express + CORS

## Run

### 1) Start backend
```bash
cd backend
npm install
npm run dev
```
Backend runs on `http://localhost:5000`.

### 2) Start frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on Vite dev server (usually `http://localhost:5173`).

## API Endpoints
- `GET /api/tasks` -> list tasks
- `POST /api/tasks` -> add task
- `PATCH /api/tasks/:id/toggle` -> toggle status
- `DELETE /api/tasks/:id` -> delete task
