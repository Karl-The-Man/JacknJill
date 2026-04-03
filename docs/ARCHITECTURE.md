# Architecture

## Overview

The repo is split into a product UI and a product backend:

- `apps/web` owns rendering, local interaction, and session orchestration.
- `apps/api` owns persistence, research caching, recommendation logic, and agent orchestration.

The UI never calls research providers directly. Founder and company research is fetched and cached in the API, then reused by both the job detail surface and the conversation agent.

## Web

`apps/web` is organized by feature and domain:

- `src/domain/*` holds typed entities and demo fixtures
- `src/features/chat` renders the conversation surface
- `src/features/jobs` renders the jobs surface
- `src/features/team-intel` renders founder and team context
- `src/features/agent-runs` owns run badges and the session hook

`useAgentSession` is the only place that coordinates selected job, conversation items, and simulated run events. This keeps component boundaries clean while the real API path is landing.

## API

`apps/api` is organized by domain, not by transport:

- `domains/candidates`
- `domains/jobs`
- `domains/companies`
- `domains/people`
- `domains/research`
- `domains/recommendations`
- `domains/conversations`

Each domain follows the same structure:

- `api.py`: FastAPI route handlers
- `schemas.py`: request and response models
- `service.py`: orchestration and business rules
- `queries.py`: direct database access

The `agent` package is thin. It pulls candidate context, research snapshots, and recommendation snapshots together into a streamed answer. The long-term rule is simple: business logic lives in domains, not in prompts.

## Streaming

V1 uses Server-Sent Events.

That is enough for:

- `run.started`
- `tool.started`
- `tool.completed`
- `message.delta`
- `message.completed`
- `run.failed`

SSE keeps the transport simple while still matching the product behavior of visible tool usage and streamed assistant output.
