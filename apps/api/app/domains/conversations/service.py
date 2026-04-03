from __future__ import annotations

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.agent.orchestrator import run_founder_fit_turn
from app.domains.candidates.service import get_current_candidate
from app.domains.companies.queries import get_company_by_id
from app.domains.conversations import queries
from app.domains.conversations.schemas import ConversationResponse, MessageResponse, SendMessageResponse
from app.domains.jobs.service import get_job_card
from app.domains.jobs import queries as job_queries


def create_conversation(session: Session, candidate_id: str, title: str) -> ConversationResponse:
    conversation = queries.create_conversation(
        session,
        candidate_profile_id=candidate_id,
        title=title,
    )
    session.commit()
    return ConversationResponse(
        id=conversation.id,
        candidate_profile_id=conversation.candidate_profile_id,
        title=conversation.title,
        created_at=conversation.created_at,
    )


def send_message(
    session: Session,
    *,
    conversation_id: str,
    candidate_id: str,
    content: str,
    job_id: str | None,
    refresh_research: bool,
) -> SendMessageResponse:
    conversation = queries.get_conversation(session, conversation_id)
    if conversation is None:
        raise HTTPException(status_code=404, detail="Conversation not found.")

    candidate = get_current_candidate(session, candidate_id)
    selected_job_id = job_id or job_queries.list_jobs(session)[0].id
    job_card = get_job_card(session, candidate_id, selected_job_id)
    job_record = job_queries.get_job_by_id(session, selected_job_id)

    if job_record is None:
        raise HTTPException(status_code=404, detail="Job not found.")

    company = get_company_by_id(session, job_record.company_id)
    if company is None:
        raise HTTPException(status_code=404, detail="Company not found.")

    user_message = queries.create_message(
        session,
        conversation_id=conversation_id,
        role="user",
        content=content,
    )
    assistant_message, run = run_founder_fit_turn(
        session,
        conversation_id=conversation_id,
        user_message_id=user_message.id,
        candidate=candidate,
        company=company,
        job=job_card,
        refresh_research=refresh_research,
    )
    session.commit()

    return SendMessageResponse(
        user_message=MessageResponse(
            id=user_message.id,
            role=user_message.role,
            content=user_message.content,
            created_at=user_message.created_at,
        ),
        assistant_message=MessageResponse(
            id=assistant_message.id,
            role=assistant_message.role,
            content=assistant_message.content,
            created_at=assistant_message.created_at,
        ),
        run_id=run.id,
    )
