from __future__ import annotations

from sqlalchemy.orm import Session

from app.domains.people import queries
from app.domains.people.schemas import PersonResponse


def get_people_for_company(session: Session, company_id: str) -> list[PersonResponse]:
    return [
        PersonResponse(
            id=person.id,
            company_id=person.company_id,
            name=person.name,
            title=person.title,
            photo_src=person.photo_src,
            credibility=person.credibility,
            fit_angle=person.fit_angle,
            linkedin_url=person.linkedin_url,
        )
        for person in queries.get_people_for_company(session, company_id)
    ]
