from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_db_session
from app.core.security import get_demo_candidate_id
from app.domains.jobs.schemas import JobResponse
from app.domains.jobs.service import get_job_card, list_job_cards

router = APIRouter(tags=["jobs"])


@router.get("/jobs", response_model=list[JobResponse])
def read_jobs(
    candidate_id: str = Depends(get_demo_candidate_id),
    session: Session = Depends(get_db_session),
) -> list[JobResponse]:
    return list_job_cards(session, candidate_id)


@router.get("/jobs/{job_id}", response_model=JobResponse)
def read_job(
    job_id: str,
    candidate_id: str = Depends(get_demo_candidate_id),
    session: Session = Depends(get_db_session),
) -> JobResponse:
    return get_job_card(session, candidate_id, job_id)
