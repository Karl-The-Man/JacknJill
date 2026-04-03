# Data Model

## Core entities

- `candidate_profiles`: one seeded demo candidate, later many
- `companies`: company-level metadata
- `people`: founders and team members tied to companies
- `jobs`: candidate-facing job opportunities
- `research_snapshots`: cached web research with citations and freshness timestamps
- `recommendation_snapshots`: stored fit summaries and score cards for candidate + job
- `conversations`: candidate conversations
- `messages`: user and assistant messages within conversations
- `agent_runs`: one record per agent turn
- `tool_calls`: tool-level records nested under a run

## Modeling choices

- Core entities stay relational.
- JSONB is reserved for raw Exa payloads, citations, score breakdowns, and run traces.
- A conversation message stores stable text output, while run and tool records store the structured stream trail behind it.

## Freshness

Research snapshots are reusable for seven days by default. If a client explicitly asks for fresh research, the API can bypass the cache and write a new snapshot.
