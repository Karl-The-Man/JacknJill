from __future__ import annotations

from datetime import datetime
from uuid import uuid4

from sqlalchemy.orm import Session

from app.agent.tools.candidate_context import build_candidate_context
from app.agent.tools.founder_fit import compose_founder_fit_response
from app.db.tables.agent import AgentRunTable, ToolCallTable
from app.domains.candidates.schemas import CandidateProfileResponse
from app.domains.conversations.queries import create_message
from app.domains.jobs.schemas import JobResponse
from app.domains.research.service import ensure_company_research


def _split_message(content: str) -> list[str]:
    midpoint = max(len(content) // 2, 1)
    return [content[:midpoint], content[midpoint:]]


def run_founder_fit_turn(
    session: Session,
    *,
    conversation_id: str,
    user_message_id: str,
    candidate: CandidateProfileResponse,
    company,
    job: JobResponse,
    refresh_research: bool,
) -> tuple[object, AgentRunTable]:
    run = AgentRunTable(
        id=f"run-{uuid4().hex}",
        conversation_id=conversation_id,
        user_message_id=user_message_id,
        assistant_message_id=None,
        status="running",
        run_trace=[],
        started_at=datetime.utcnow(),
    )
    session.add(run)
    session.flush()

    trace: list[dict[str, object]] = [{"type": "run.started", "data": {"run_id": run.id}}]
    research_snapshot, cache_hit = ensure_company_research(session, company=company, refresh=refresh_research)
    trace.append(
        {
            "type": "tool.started",
            "data": {
                "run_id": run.id,
                "tool_name": "exa_search",
                "mode": "cache" if cache_hit else "refresh",
            },
        }
    )

    tool_call = ToolCallTable(
        id=f"tool-{uuid4().hex}",
        agent_run_id=run.id,
        tool_name="exa_search",
        status="completed",
        payload={"company_id": company.id, "company_name": company.name},
        result={"cache_hit": cache_hit, "summary": research_snapshot.summary},
        started_at=datetime.utcnow(),
        completed_at=datetime.utcnow(),
    )
    session.add(tool_call)
    session.flush()

    trace.append(
        {
            "type": "tool.completed",
            "data": {
                "run_id": run.id,
                "tool_name": "exa_search",
                "cache_hit": cache_hit,
            },
        }
    )

    assistant_text = compose_founder_fit_response(
        candidate_context=build_candidate_context(candidate),
        job=job,
        research_summary=research_snapshot.summary,
    )
    assistant_message = create_message(
        session,
        conversation_id=conversation_id,
        role="assistant",
        content=assistant_text,
    )

    for chunk in _split_message(assistant_text):
        trace.append({"type": "message.delta", "data": {"content": chunk}})

    trace.append(
        {
            "type": "message.completed",
            "data": {"message_id": assistant_message.id, "content": assistant_text},
        }
    )

    run.assistant_message_id = assistant_message.id
    run.status = "completed"
    run.completed_at = datetime.utcnow()
    run.run_trace = trace
    session.flush()
    return assistant_message, run
