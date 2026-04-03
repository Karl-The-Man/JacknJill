from __future__ import annotations

from pydantic import BaseModel, Field


class FounderProfileResponse(BaseModel):
    photo_src: str
    name: str
    title: str
    credibility: str
    fit_angle: str
    linkedin_href: str


class JobTabResponse(BaseModel):
    id: str
    label: str
    panel_title: str
    tone: str | None = None
    panel_type: str
    body: str | None = None
    bullets: list[str] = Field(default_factory=list)
    fit_summary: str | None = None
    founders: list[FounderProfileResponse] = Field(default_factory=list)


class JobResponse(BaseModel):
    id: str
    company: str
    role_title: str
    posted_label: str
    logo_src: str
    logo_alt: str
    website_href: str
    job_post_href: str
    tabs: dict[str, JobTabResponse]
