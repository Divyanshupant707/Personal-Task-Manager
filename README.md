# Personal Task Manager
<img width="1071" height="772" alt="image" src="https://github.com/user-attachments/assets/9c5c4e8f-d41d-4c79-a3bb-0ff7b7516db4" />

A simple full-stack to-do list app: React (Vite) frontend + Node/Express
backend, with tasks persisted to a JSON file. No authentication — it's
built for a single user.

## Project structure

```
task-manager/
├── backend/                # Node + Express API
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── utils/
│   │   └── fileStore.js    # reads/writes data/tasks.json
│   ├── data/
│   │   └── tasks.json      # persisted task data
│   ├── tests/
│   │   └── tasks.test.js   # API integration tests
│   ├── app.js               # Express app (exported for tests)
│   ├── server.js            # starts the HTTP server
│   └── package.json
│
└── frontend/                # React + Vite app
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.jsx
    │   │   ├── TaskItem.jsx
    │   │   ├── TaskList.jsx
    │   │   ├── FilterBar.jsx
    │   │   └── StatsBar.jsx
    │   ├── api.js            # fetch wrapper for the backend API
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Tech stack

- **Backend:** Node.js, Express, plain JSON file storage (`backend/data/tasks.json`)
- **Frontend:** React (Vite), functional components + hooks, plain CSS
- **Testing:** Node's built-in test runner (`node --test`) + `fetch` for API integration tests

## How to run it locally

You'll need Node.js 18+ (for built-in `fetch` and the test runner).

### 1. Start the backend

```bash
cd backend
npm install
npm run dev      # or: npm start
```

The API runs at `http://localhost:5000`. It exposes:

| Method | Endpoint                | Description                          |
|--------|-------------------------|--------------------------------------|
| GET    | `/api/tasks`            | List all tasks (newest first)         |
| POST   | `/api/tasks`            | Create a task `{ title, description?, dueDate? }` |
| PUT    | `/api/tasks/:id`        | Update a task's title/description/dueDate/completed |
| PATCH  | `/api/tasks/:id/toggle` | Toggle a task's completed status      |
| DELETE | `/api/tasks/:id`        | Delete a task                         |

Tasks are stored in `backend/data/tasks.json`, so they survive server restarts.

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies any request to
`/api/*` to `http://localhost:5000`, so the frontend and backend can run on
different ports without CORS issues during development (the backend also
has `cors` enabled directly, as a fallback).

### 3. Run the backend tests (optional)

```bash
cd backend
npm test
```

This runs a few integration tests against the API (create, list, toggle,
delete) using a temporary data file, so it won't touch your real tasks.

## Features implemented

- Add a task with title (required), optional description and due date
- View all tasks, sorted by creation date (newest first)
- Toggle a task between complete / incomplete
- Edit a task's title, description, and due date inline
- Delete a task, with a `window.confirm` prompt before deletion
- Filter by All / Active / Completed
- Active vs completed task counts shown in the header
- Overdue tasks (past due date, not completed) are visually highlighted
  with an orange border and label
- Empty state messages (different copy depending on filter/search)
- Search tasks by title (bonus)
- Persistence via JSON file across server restarts (bonus)

## What's not implemented / known limitations

- **Drag-and-drop reordering** was not implemented — tasks are always
  sorted by creation date. With more time I'd add a `sortOrder` field and
  a library like `@dnd-kit/core` to handle reordering, persisting the new
  order back to the JSON file.
- **No loading/error states beyond the basics.** Errors from the API show
  up as a simple banner at the top; with more time I'd add per-action
  feedback (e.g. a toast when a save fails) and a retry option.
- **No pagination/virtualization.** Fine for a personal to-do list, but a
  very large list would benefit from it.
- **Validation is minimal** — only the title is required and checked on
  both client and server. Due dates aren't validated for format beyond
  the native `<input type="date">` picker.
- **The JSON file store is not safe for concurrent writes** (e.g. multiple
  tabs editing simultaneously could race). For a single-user local app
  this is fine; a real app would use SQLite or a proper database.
- **Styling** is hand-written plain CSS rather than a component library —
  functional and reasonably tidy, but not exhaustively tested across
  browsers/screen sizes beyond basic responsiveness.

## What I'd improve with more time

- Add drag-and-drop reordering (bonus item)
- Add more tests, including frontend component tests (e.g. with Vitest +
  React Testing Library) and edge cases on the backend (invalid IDs,
  malformed payloads)
- Switch storage to SQLite for safer concurrent access and easier querying
  (e.g. filtering/sorting on the server instead of the client)
- Add optimistic UI updates for toggle/edit so the UI feels instant even
  before the API responds
- Replace `window.confirm` with a proper in-app confirmation modal for a
  more consistent look and feel
