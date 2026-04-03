from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_db_session
from app.core.security import get_demo_candidate_id
from app.domains.candidates.schemas import CandidateProfileResponse
from app.domains.candidates.service import get_current_candidate

router = APIRouter(tags=["candidates"])


@router.get("/me", response_model=CandidateProfileResponse)
def read_me(
    candidate_id: str = Depends(get_demo_candidate_id),
    session: Session = Depends(get_db_session),
) -> CandidateProfileResponse:
    return get_current_candidate(session, candidate_id)
