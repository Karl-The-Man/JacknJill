from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.tables.company import PersonTable


def get_people_for_company(session: Session, company_id: str) -> list[PersonTable]:
    return list(
        session.scalars(
            select(PersonTable)
            .where(PersonTable.company_id == company_id)
            .order_by(PersonTable.display_order.asc())
        )
    )
