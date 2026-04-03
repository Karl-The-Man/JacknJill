from __future__ import annotations

from pydantic import BaseModel


class CandidateProfileResponse(BaseModel):
    id: str
    first_name: str
    target_roles: list[str]
    location_preferences: list[str]
    motivations: list[str]
