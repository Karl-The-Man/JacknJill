# JacknJill Agent Demo

JacknJill is now structured as a staged product repo instead of a single-file UI spike.

It keeps the original Team tab demo, but the shape now supports:

- `apps/web`: the Next.js product UI
- `apps/api`: the FastAPI backend for candidate, jobs, research, recommendations, and conversations
- `docs`: architecture, data model, and ADRs
- `infra`: local dev infrastructure notes and Docker assets
- `scripts`: bootstrap, seed, and OpenAPI client generation helpers

## What changed

- Moved the Next app into `apps/web`
- Split the old dashboard monolith into feature and domain modules
- Added a single `useAgentSession` hook as the frontend integration seam
- Added a FastAPI backend scaffold under `apps/api`
- Added docs, Docker Compose, env defaults, and repo-level dev scripts

## Run locally

### Web only

```bash
npm install --prefix apps/web
npm run dev --prefix apps/web
```

### API only

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e apps/api
uvicorn app.main:app --reload --app-dir apps/api
```

### Full stack with Postgres

```bash
docker compose up --build
```

## Key docs

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- [`docs/DATA_MODEL.md`](./docs/DATA_MODEL.md)
- [`docs/ADR/0001-staged-repo-split-and-sse.md`](./docs/ADR/0001-staged-repo-split-and-sse.md)
