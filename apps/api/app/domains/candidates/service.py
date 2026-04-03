from __future__ import annotations

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.domains.candidates import queries
from app.domains.candidates.schemas import CandidateProfileResponse


def get_current_candidate(session: Session, candidate_id: str | None = None) -> CandidateProfileResponse:
    record = (
        queries.get_candidate_by_id(session, candidate_id)
        if candidate_id is not None
        else queries.get_default_candidate(session)
    )

    if record is None:
        raise HTTPException(status_code=404, detail="Candidate profile not found.")

    return CandidateProfileResponse(
        id=record.id,
        first_name=record.first_name,
        target_roles=record.target_roles.split("|"),
        location_preferences=record.location_preferences.split("|"),
        motivations=record.motivations.split("|"),
    )
