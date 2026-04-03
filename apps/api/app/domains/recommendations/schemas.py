from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class RecommendationSnapshotResponse(BaseModel):
    id: str
    candidate_profile_id: str
    job_id: str
    summary: str
    team_fit_summary: str
    score_label: str
    score_breakdown: dict[str, Any] = Field(default_factory=dict)
