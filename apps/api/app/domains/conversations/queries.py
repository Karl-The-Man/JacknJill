from __future__ import annotations

from datetime import datetime
from uuid import uuid4

from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from app.db.tables.agent import AgentRunTable
from app.db.tables.conversation import ConversationTable, MessageTable


def create_conversation(session: Session, *, candidate_profile_id: str, title: str) -> ConversationTable:
    conversation = ConversationTable(
        id=f"conversation-{uuid4().hex}",
        candidate_profile_id=candidate_profile_id,
        title=title,
        created_at=datetime.utcnow(),
    )
    session.add(conversation)
    session.flush()
    return conversation


def get_conversation(session: Session, conversation_id: str) -> ConversationTable | None:
    return session.scalar(
        select(ConversationTable).where(ConversationTable.id == conversation_id)
    )


def create_message(
    session: Session,
    *,
    conversation_id: str,
    role: str,
    content: str,
) -> MessageTable:
    message = MessageTable(
        id=f"message-{uuid4().hex}",
        conversation_id=conversation_id,
        role=role,
        content=content,
        created_at=datetime.utcnow(),
    )
    session.add(message)
    session.flush()
    return message


def get_latest_agent_run(session: Session, conversation_id: str) -> AgentRunTable | None:
    return session.scalar(
        select(AgentRunTable)
        .where(AgentRunTable.conversation_id == conversation_id)
        .order_by(desc(AgentRunTable.started_at))
        .limit(1)
    )
