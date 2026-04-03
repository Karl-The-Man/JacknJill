from __future__ import annotations

from datetime import datetime
from uuid import uuid4

from sqlalchemy.orm import Session

from app.db.tables.job import JobTable, RecommendationSnapshotTable
from app.domains.recommendations import queries


def _default_score_breakdown(job: JobTable) -> dict[str, dict[str, str | None]]:
    location_tone = "yellow" if "Berlin" in job.location_label else None
    compensation_tone = "yellow" if "est." in job.compensation_label.lower() else None

    return {
        "jack": {"tone": None},
        "role": {"tone": None},
        "location": {"tone": location_tone},
        "compensation": {"tone": compensation_tone},
        "skills": {"tone": None},
        "culture": {"tone": None},
        "team": {"tone": None},
    }


def ensure_recommendation_snapshot(
    session: Session,
    *,
    candidate_profile_id: str,
    job: JobTable,
    founder_names: list[str],
) -> RecommendationSnapshotTable:
    existing = queries.get_latest_recommendation(
        session,
        candidate_profile_id=candidate_profile_id,
        job_id=job.id,
    )

    if existing is not None:
        return existing

    snapshot = RecommendationSnapshotTable(
        id=f"rec-{uuid4().hex}",
        candidate_profile_id=candidate_profile_id,
        job_id=job.id,
        summary=f"{job.role_title} at {job.id} is a strong fit for a founder-first builder profile.",
        team_fit_summary=(
            f"The founder story is the decisive signal here: {', '.join(founder_names)} make the role feel close to product, hiring, and company direction."
        ),
        score_label="strong-fit",
        score_breakdown=_default_score_breakdown(job),
        created_at=datetime.utcnow(),
    )
    session.add(snapshot)
    session.flush()
    return snapshot
