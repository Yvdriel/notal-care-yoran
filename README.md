# Notal Task List

Small task list app. FastAPI backend, React frontend, SQLite through SQLAlchemy.

## Stack
- shadcn/ui
- React
- Tailwind
- Vite
- Python / FastAPI
- SQLAlchemy
- Pydantic
- SQLite

## Run

### Backend
```
cd backend
uv run --with-requirements requirements.txt uvicorn app.main:app --reload
```

### Frontend
```
cd frontend
npm install
npm run dev
```

Backend serves on http://localhost:8000, frontend on http://localhost:5174.

---

Single run command, both at once from the repo root:
```
(cd backend && uv run --with-requirements requirements.txt uvicorn app.main:app --reload) & (cd frontend && npm install && npm run dev)
```

To start fresh, delete the database:

```
rm backend/tasks.db
```
