# ADR 0001: Staged Repo Split and SSE for V1 Agent Streaming

## Status

Accepted

## Context

The repo started as a single Next.js demo with one large dashboard component. The next milestone is a founder-fit agent demo that needs a real backend, persistent state, and a migration path that does not destroy the existing UI.

## Decision

- Split the repo into `apps/web` and `apps/api`
- Preserve the current UI while modularizing it by feature and domain
- Add a FastAPI backend with domain-oriented modules
- Use SSE instead of WebSockets for the first streamed agent implementation

## Consequences

- The frontend gets a clean migration path from static demo to real API-backed product
- The backend owns research caching and recommendation logic from the start
- SSE is simpler to operate and explain than WebSockets for one-way streamed agent output
- If bidirectional low-latency collaboration is needed later, the transport can evolve without changing the domain boundaries
