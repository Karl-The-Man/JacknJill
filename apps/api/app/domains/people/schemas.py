from __future__ import annotations

from pydantic import BaseModel


class PersonResponse(BaseModel):
    id: str
    company_id: str
    name: str
    title: str
    photo_src: str
    credibility: str
    fit_angle: str
    linkedin_url: str
