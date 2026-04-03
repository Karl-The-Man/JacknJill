from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.tables.candidate import CandidateProfileTable


def get_candidate_by_id(session: Session, candidate_id: str) -> CandidateProfileTable | None:
    return session.scalar(
        select(CandidateProfileTable).where(CandidateProfileTable.id == candidate_id)
    )


def get_default_candidate(session: Session) -> CandidateProfileTable | None:
    return session.scalar(select(CandidateProfileTable).limit(1))
