from __future__ import annotations

from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

from app.agent.stream import iter_sse_events
from app.core.dependencies import get_db_session
from app.core.security import get_demo_candidate_id
from app.domains.conversations import queries
from app.domains.conversations.schemas import (
    ConversationCreateRequest,
    ConversationResponse,
    MessageCreateRequest,
    SendMessageResponse,
)
from app.domains.conversations.service import create_conversation, send_message

router = APIRouter(tags=["conversations"])


@router.post("/conversations", response_model=ConversationResponse)
def create_conversation_route(
    payload: ConversationCreateRequest,
    candidate_id: str = Depends(get_demo_candidate_id),
    session: Session = Depends(get_db_session),
) -> ConversationResponse:
    return create_conversation(session, candidate_id, payload.title)


@router.post("/conversations/{conversation_id}/messages", response_model=SendMessageResponse)
def create_message_route(
    conversation_id: str,
    payload: MessageCreateRequest,
    candidate_id: str = Depends(get_demo_candidate_id),
    session: Session = Depends(get_db_session),
) -> SendMessageResponse:
    return send_message(
        session,
        conversation_id=conversation_id,
        candidate_id=candidate_id,
        content=payload.content,
        job_id=payload.job_id,
        refresh_research=payload.refresh_research,
    )


@router.get("/conversations/{conversation_id}/stream")
def stream_conversation_route(
    conversation_id: str,
    session: Session = Depends(get_db_session),
) -> StreamingResponse:
    run = queries.get_latest_agent_run(session, conversation_id)
    events = run.run_trace if run is not None else [{"type": "run.failed", "data": {"reason": "No run found."}}]
    return StreamingResponse(iter_sse_events(events), media_type="text/event-stream")
