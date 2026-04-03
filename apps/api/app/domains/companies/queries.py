from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.tables.company import CompanyTable


def get_company_by_id(session: Session, company_id: str) -> CompanyTable | None:
    return session.scalar(select(CompanyTable).where(CompanyTable.id == company_id))
