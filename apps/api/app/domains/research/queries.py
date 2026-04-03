from __future__ import annotations

from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from app.db.tables.company import ResearchSnapshotTable


def get_latest_snapshot(
    session: Session,
    *,
    entity_type: str,
    entity_id: str,
) -> ResearchSnapshotTable | None:
    return session.scalar(
        select(ResearchSnapshotTable)
        .where(
            ResearchSnapshotTable.entity_type == entity_type,
            ResearchSnapshotTable.entity_id == entity_id,
        )
        .order_by(desc(ResearchSnapshotTable.fetched_at))
        .limit(1)
    )
