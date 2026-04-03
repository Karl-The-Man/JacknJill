from __future__ import annotations

from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from app.db.tables.job import RecommendationSnapshotTable


def get_latest_recommendation(
    session: Session,
    *,
    candidate_profile_id: str,
    job_id: str,
) -> RecommendationSnapshotTable | None:
    return session.scalar(
        select(RecommendationSnapshotTable)
        .where(
            RecommendationSnapshotTable.candidate_profile_id == candidate_profile_id,
            RecommendationSnapshotTable.job_id == job_id,
        )
        .order_by(desc(RecommendationSnapshotTable.created_at))
        .limit(1)
    )
