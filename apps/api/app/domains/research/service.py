from __future__ import annotations

from datetime import datetime, timedelta, timezone
from uuid import uuid4

from sqlalchemy.orm import Session

from app.agent.tools.exa_search import fetch_company_research
from app.core.config import get_settings
from app.db.tables.company import CompanyTable, ResearchSnapshotTable
from app.domains.people.queries import get_people_for_company
from app.domains.research import queries


def ensure_company_research(
    session: Session,
    *,
    company: CompanyTable,
    refresh: bool = False,
) -> tuple[ResearchSnapshotTable, bool]:
    settings = get_settings()
    latest = queries.get_latest_snapshot(
        session,
        entity_type="company",
        entity_id=company.id,
    )
    ttl_boundary = datetime.now(timezone.utc) - timedelta(days=settings.research_ttl_days)

    latest_fetched_at = None
    if latest is not None:
        latest_fetched_at = (
            latest.fetched_at
            if latest.fetched_at.tzinfo is not None
            else latest.fetched_at.replace(tzinfo=timezone.utc)
        )

    if latest is not None and not refresh and latest_fetched_at is not None and latest_fetched_at >= ttl_boundary:
        return latest, True

    founders = get_people_for_company(session, company.id)
    result = fetch_company_research(company.name, [founder.name for founder in founders])
    snapshot = ResearchSnapshotTable(
        id=f"research-{uuid4().hex}",
        entity_type="company",
        entity_id=company.id,
        provider=result["provider"],
        query=result["query"],
        summary=result["summary"],
        citations=result["citations"],
        raw_payload=result["raw_payload"],
        fetched_at=datetime.now(timezone.utc),
    )
    session.add(snapshot)
    session.flush()
    return snapshot, False
