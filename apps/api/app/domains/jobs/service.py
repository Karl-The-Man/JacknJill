from __future__ import annotations

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.domains.candidates.service import get_current_candidate
from app.domains.companies.queries import get_company_by_id
from app.domains.jobs import queries
from app.domains.jobs.schemas import FounderProfileResponse, JobResponse, JobTabResponse
from app.domains.people.queries import get_people_for_company
from app.domains.recommendations.service import ensure_recommendation_snapshot


def _serialize_job(
    *,
    company_name: str,
    logo_src: str,
    logo_alt: str,
    website_url: str,
    job,
    recommendation,
    founders,
) -> JobResponse:
    founder_responses = [
        FounderProfileResponse(
            photo_src=founder.photo_src,
            name=founder.name,
            title=founder.title,
            credibility=founder.credibility,
            fit_angle=founder.fit_angle,
            linkedin_href=founder.linkedin_url,
        )
        for founder in founders
    ]
    tones = recommendation.score_breakdown

    tabs = {
        "jack": JobTabResponse(
            id="jack",
            label="Jack",
            panel_title="Summary",
            tone=tones.get("jack", {}).get("tone"),
            panel_type="bullets",
            bullets=job.jack_summary,
        ),
        "role": JobTabResponse(
            id="role",
            label="Role",
            panel_title="Excellent on role",
            tone=tones.get("role", {}).get("tone"),
            panel_type="body",
            body=job.role_summary,
        ),
        "location": JobTabResponse(
            id="location",
            label=job.location_label,
            panel_title="Excellent on location" if tones.get("location", {}).get("tone") is None else "Good on location",
            tone=tones.get("location", {}).get("tone"),
            panel_type="body",
            body=job.location_summary,
        ),
        "compensation": JobTabResponse(
            id="compensation",
            label=job.compensation_label,
            panel_title="Excellent on compensation"
            if tones.get("compensation", {}).get("tone") is None
            else "Good on compensation",
            tone=tones.get("compensation", {}).get("tone"),
            panel_type="body",
            body=job.compensation_summary,
        ),
        "skills": JobTabResponse(
            id="skills",
            label="Skills",
            panel_title="Excellent on skills",
            tone=tones.get("skills", {}).get("tone"),
            panel_type="body",
            body=job.skills_summary,
        ),
        "culture": JobTabResponse(
            id="culture",
            label="Culture",
            panel_title="Excellent on culture",
            tone=tones.get("culture", {}).get("tone"),
            panel_type="body",
            body=job.culture_summary,
        ),
        "team": JobTabResponse(
            id="team",
            label="Team",
            panel_title="Excellent on team",
            tone=tones.get("team", {}).get("tone"),
            panel_type="team",
            fit_summary=recommendation.team_fit_summary,
            founders=founder_responses,
        ),
    }

    return JobResponse(
        id=job.id,
        company=company_name,
        role_title=job.role_title,
        posted_label=job.posted_label,
        logo_src=logo_src,
        logo_alt=logo_alt,
        website_href=website_url,
        job_post_href=job.job_post_url,
        tabs=tabs,
    )


def list_job_cards(session: Session, candidate_id: str) -> list[JobResponse]:
    candidate = get_current_candidate(session, candidate_id)
    job_records = queries.list_jobs(session)
    responses: list[JobResponse] = []

    for job in job_records:
        company = get_company_by_id(session, job.company_id)
        if company is None:
            continue
        founders = get_people_for_company(session, job.company_id)
        recommendation = ensure_recommendation_snapshot(
            session,
            candidate_profile_id=candidate.id,
            job=job,
            founder_names=[founder.name for founder in founders],
        )
        responses.append(
            _serialize_job(
                company_name=company.name,
                logo_src=company.logo_src,
                logo_alt=company.logo_alt,
                website_url=company.website_url,
                job=job,
                recommendation=recommendation,
                founders=founders,
            )
        )

    return responses


def get_job_card(session: Session, candidate_id: str, job_id: str) -> JobResponse:
    candidate = get_current_candidate(session, candidate_id)
    job = queries.get_job_by_id(session, job_id)

    if job is None:
        raise HTTPException(status_code=404, detail="Job not found.")

    company = get_company_by_id(session, job.company_id)
    if company is None:
        raise HTTPException(status_code=404, detail="Company not found.")

    founders = get_people_for_company(session, job.company_id)
    recommendation = ensure_recommendation_snapshot(
        session,
        candidate_profile_id=candidate.id,
        job=job,
        founder_names=[founder.name for founder in founders],
    )

    return _serialize_job(
        company_name=company.name,
        logo_src=company.logo_src,
        logo_alt=company.logo_alt,
        website_url=company.website_url,
        job=job,
        recommendation=recommendation,
        founders=founders,
    )
