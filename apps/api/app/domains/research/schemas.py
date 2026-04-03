from __future__ import annotations

from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class ResearchSnapshotResponse(BaseModel):
    id: str
    entity_type: str
    entity_id: str
    provider: str
    query: str
    summary: str
    citations: list[dict[str, Any]] = Field(default_factory=list)
    fetched_at: datetime
