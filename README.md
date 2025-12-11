# Simple Todo Manager

Full-stack minimal Todo manager using Express (Node.js) and a static React frontend (served from `public/`).

Features
- POST /tasks – create task
- GET /tasks – list tasks
- POST /tasks/{taskId}/complete – mark complete

Run

```bash
npm install
npm start
```

Open http://localhost:3000 in your browser.

Notes
- Uses SQLite (`data.sqlite3`) in the project root for persistence.
- Frontend is a basic React app (no build required) using unpkg CDN.
