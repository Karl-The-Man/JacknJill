from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.tables.job import JobTable


def list_jobs(session: Session) -> list[JobTable]:
    return list(session.scalars(select(JobTable).order_by(JobTable.display_order.asc())))


def get_job_by_id(session: Session, job_id: str) -> JobTable | None:
    return session.scalar(select(JobTable).where(JobTable.id == job_id))
