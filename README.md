# Engineering Decision Intelligence

The AI Memory Layer for Software Engineering Teams.

Engineering Decision Intelligence (EDI) is a demo-ready SaaS MVP that scans repositories, builds architecture context, remembers engineering decisions, generates documentation, and lets engineers ask AI questions about their codebase.

## Screenshots

Add screenshots from the running demo:

- Landing page
- Dashboard metrics and charts
- Architecture graph
- Decision timeline
- Bug investigator
- AI chat

## What Is Included

- Premium dark dashboard inspired by Linear, Vercel, Notion AI, OpenAI, and GitHub.
- FastAPI backend with modular routers, services, SQLAlchemy models, SQLite, and seeded realistic mock data.
- AI service using the OpenAI Responses API when `OPENAI_API_KEY` is configured.
- Deterministic demo fallbacks when no API key is present.
- GitPython repository analyzer for local path scans.
- Pages for landing, dashboard, repositories, architecture, decisions, bug investigator, AI chat, documentation, and settings.
- Docker and docker-compose setup.
- Basic API tests.

## Architecture

```mermaid
flowchart LR
  UI["Next.js 15 Dashboard"] --> API["FastAPI API"]
  API --> DB["SQLite + SQLAlchemy"]
  API --> AI["OpenAI Responses API"]
  API --> Git["GitPython Repository Analyzer"]
  DB --> Memory["Decisions, Commits, Docs, Repository Context"]
```

## Local Development

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Expected output:

```text
Uvicorn running on http://127.0.0.1:8000
```

Verify:

- Open `http://localhost:8000/health`
- Open `http://localhost:8000/docs`
- Run `pytest`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Expected output:

```text
Local: http://localhost:3000
```

Verify:

- Open `http://localhost:3000`
- Navigate to `/dashboard`
- Ask a question on `/chat`
- Run a bug investigation on `/bug-investigator`

## Docker

```bash
docker compose up --build
```

Frontend: `http://localhost:3000`

Backend: `http://localhost:8000`

## Environment

Copy `.env.example` to `.env`.

```bash
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

The app works without `OPENAI_API_KEY` using deterministic demo responses.

## API Endpoints

- `POST /api/repository/connect`
- `POST /api/repository/upload`
- `POST /api/repository/scan`
- `GET /api/repositories`
- `GET /api/architecture`
- `POST /api/chat`
- `POST /api/bug-analysis`
- `POST /api/generate-docs`
- `GET /api/decisions`
- `GET /api/dashboard`

## Future Roadmap

- GitHub app installation and webhook ingestion.
- Slack, Jira, and PR context connectors.
- Vector search over code, commits, docs, and decisions.
- Organization workspaces and role-based access control.
- Background scan workers and scheduled repository refresh.
- Decision review workflow with human approval.
