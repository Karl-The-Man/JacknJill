from __future__ import annotations

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.domains.companies import queries
from app.domains.companies.schemas import CompanyResponse


def get_company(session: Session, company_id: str) -> CompanyResponse:
    company = queries.get_company_by_id(session, company_id)
    if company is None:
        raise HTTPException(status_code=404, detail="Company not found.")

    return CompanyResponse(
        id=company.id,
        name=company.name,
        logo_src=company.logo_src,
        logo_alt=company.logo_alt,
        website_url=company.website_url,
    )
