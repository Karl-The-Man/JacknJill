from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel


class ConversationCreateRequest(BaseModel):
    title: str = "Founder fit exploration"


class ConversationResponse(BaseModel):
    id: str
    candidate_profile_id: str
    title: str
    created_at: datetime


class MessageCreateRequest(BaseModel):
    content: str
    job_id: str | None = None
    refresh_research: bool = False


class MessageResponse(BaseModel):
    id: str
    role: str
    content: str
    created_at: datetime


class SendMessageResponse(BaseModel):
    user_message: MessageResponse
    assistant_message: MessageResponse
    run_id: str
