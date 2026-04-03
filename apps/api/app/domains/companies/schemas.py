from __future__ import annotations

from pydantic import BaseModel


class CompanyResponse(BaseModel):
    id: str
    name: str
    logo_src: str
    logo_alt: str
    website_url: str
