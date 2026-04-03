#!/usr/bin/env python3
from __future__ import annotations

import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "apps/api"))

from app.db.base import Base
from app.db.session import SessionLocal, engine
from app.db.tables import (
    AgentRunTable,
    CandidateProfileTable,
    CompanyTable,
    ConversationTable,
    JobTable,
    MessageTable,
    PersonTable,
    RecommendationSnapshotTable,
    ResearchSnapshotTable,
    ToolCallTable,
)


def seed() -> None:
    Base.metadata.create_all(bind=engine)
    session = SessionLocal()
    now = datetime.now(timezone.utc)

    try:
        for model in [
            ToolCallTable,
            AgentRunTable,
            MessageTable,
            ConversationTable,
            RecommendationSnapshotTable,
            ResearchSnapshotTable,
            JobTable,
            PersonTable,
            CompanyTable,
            CandidateProfileTable,
        ]:
            session.query(model).delete()

        session.add(
            CandidateProfileTable(
                id="candidate-karl",
                first_name="Karl",
                target_roles="Founding Engineer|AI Engineer|Product Engineer",
                location_preferences="London|San Francisco|Berlin",
                motivations="Work shoulder-to-shoulder with founders|Own product and engineering decisions early|Join high-intensity teams with real upside",
                created_at=now,
            )
        )

        companies = [
            CompanyTable(
                id="company-uplane",
                name="Uplane",
                logo_src="/uplane-logo.jpg",
                logo_alt="Uplane logo",
                website_url="https://uplane.com/",
                created_at=now,
            ),
            CompanyTable(
                id="company-plato",
                name="Plato",
                logo_src="/platoapp.jpeg",
                logo_alt="Plato logo",
                website_url="https://www.platoapp.ai/",
                created_at=now,
            ),
            CompanyTable(
                id="company-jacknjill",
                name="Jack & Jill",
                logo_src="/brand-logo.png",
                logo_alt="Jack & Jill logo",
                website_url="https://jackandjill.ai/",
                created_at=now,
            ),
        ]
        session.add_all(companies)

        people = [
            PersonTable(
                id="person-uplane-julius",
                company_id="company-uplane",
                name="Julius Korfgen",
                title="Co-Founder & CEO",
                photo_src="/uplane-founder-a.jpg",
                credibility="Managed 7-digit monthly ad spend and helped scale a lead platform from zero to more than $10m monthly revenue in twelve weeks.",
                fit_angle="Strong customer and growth instincts. Good match for a founder-led apprenticeship.",
                linkedin_url="https://www.linkedin.com/in/julius-koerfgen/",
                display_order=0,
                created_at=now,
            ),
            PersonTable(
                id="person-uplane-lukas",
                company_id="company-uplane",
                name="Lukas Vollmer",
                title="Founder",
                photo_src="/uplane-founder-c.jpg",
                credibility="Fifteen years of full-stack experience and former Head of Engineering at two YC-backed companies.",
                fit_angle="Strong technical founder signal and close product/engineering collaboration.",
                linkedin_url="https://www.linkedin.com/in/lukasvollmer/",
                display_order=1,
                created_at=now,
            ),
            PersonTable(
                id="person-plato-benedikt",
                company_id="company-plato",
                name="Benedikt Nolte",
                title="Founder & CEO",
                photo_src="/plato-benedikt.webp",
                credibility="Wholesale family-business background with operating experience at McKinsey and Cherry Ventures.",
                fit_angle="Strong customer intuition and commercial grounding.",
                linkedin_url="https://www.linkedin.com/in/benediktnolte/",
                display_order=0,
                created_at=now,
            ),
            PersonTable(
                id="person-plato-matthias",
                company_id="company-plato",
                name="Matthias Heinrich",
                title="Founder & CPO",
                photo_src="/plato-matthias.webp",
                credibility="Built startups at Rocket Internet and advised digitization projects at Roland Berger.",
                fit_angle="Product decisions tied to real operations work.",
                linkedin_url="https://www.linkedin.com/in/matthiasheinrichmorales/",
                display_order=1,
                created_at=now,
            ),
            PersonTable(
                id="person-jnj-matthew",
                company_id="company-jacknjill",
                name="Matthew Wilson",
                title="Co-Founder",
                photo_src="/jnj-matthew.jpg",
                credibility="Three-time founder and former co-CEO of Omnipresent, scaled from zero to $600m in three years.",
                fit_angle="Repeat founder with very strong execution history.",
                linkedin_url="https://www.linkedin.com/in/matthew-wilson-671a757a/",
                display_order=0,
                created_at=now,
            ),
            PersonTable(
                id="person-jnj-saaras",
                company_id="company-jacknjill",
                name="Saaras Mehan",
                title="Co-Founder",
                photo_src="/jnj-saaras.jpg",
                credibility="Two-time founder with YC, EF, Cambridge, and Microsoft Research background, plus a run from zero to $3m ARR in one year.",
                fit_angle="Technical founder with strong ambition and pace.",
                linkedin_url="https://www.linkedin.com/in/saaras-mehan/",
                display_order=1,
                created_at=now,
            ),
        ]
        session.add_all(people)

        jobs = [
            JobTable(
                id="job-uplane",
                company_id="company-uplane",
                role_title="Founding AI Engineer",
                posted_label="Posted last month",
                job_post_url="https://jobs.ashbyhq.com/uplane/4d643fab-1e42-4f07-b28a-d3a2ec181bc5?utm_source=jackandjill",
                location_label="San Francisco · Onsite",
                compensation_label="est. $90k - $110k",
                jack_summary=[
                    "Uplane builds AI for marketing budget optimization and wants a founding engineer close to both product and growth.",
                    "Your AI focus and early-stage bias line up with the leverage profile of the role.",
                    "The open question is compensation clarity for San Francisco and how much true product ownership sits with the first engineering hire.",
                ],
                role_summary="Founding AI Engineer scope and first-principles product work match the kind of early-stage leverage you want.",
                location_summary="San Francisco is a top preference, and the role is fully in-person with relocation support mentioned.",
                compensation_summary="The package looks directionally right for a first engineer seat, but the public material still leaves real cash and equity questions unanswered.",
                skills_summary="AI, backend systems, TypeScript, and PostgreSQL all map well to your current stack and the kind of product work you want.",
                culture_summary="This reads like a compact, high-intensity team where speed matters and the founding engineer is expected to operate with broad agency.",
                display_order=0,
                created_at=now,
            ),
            JobTable(
                id="job-plato",
                company_id="company-plato",
                role_title="Full-Stack Typescript Product Engineer",
                posted_label="Posted last month",
                job_post_url="https://jobs.ashbyhq.com/platoapp",
                location_label="Berlin · Hybrid",
                compensation_label="est. £60k - £80k",
                jack_summary=[
                    "Plato is a founder-led AI wholesale platform with a strong product seat for a full-stack engineer.",
                    "The upside is proximity to customer pain and a clear product problem. The downside is less explicit compensation and relocation detail.",
                    "This looks more like a product craft bet than a pure technical moonshot.",
                ],
                role_summary="A product-heavy TypeScript role with founder proximity still maps well to your profile, even if it is less AI-first than Uplane.",
                location_summary="Berlin is still on your list, but it is a step down from London or San Francisco for in-person founder density.",
                compensation_summary="The package could still work with strong equity, but the public signal is softer than the other opportunities.",
                skills_summary="Full-stack TypeScript, product sense, and building for real operations teams all fit the things you already do well.",
                culture_summary="This looks like a demanding founder environment, but the energy is more operating-system-for-an-industry than frontier engineering.",
                display_order=1,
                created_at=now,
            ),
            JobTable(
                id="job-jacknjill",
                company_id="company-jacknjill",
                role_title="Founding Engineer",
                posted_label="Posted recently",
                job_post_url="https://jackandjill.ai/",
                location_label="London · Onsite",
                compensation_label="£240k+ total comp",
                jack_summary=[
                    "Jack & Jill is building agents for both candidates and companies and is unusually explicit about speed, ambition, and founder access.",
                    "The role lines up almost perfectly with your stack: Next.js, TypeScript, Python, FastAPI, and PostgreSQL.",
                    "If the bar is to learn fast while building shoulder-to-shoulder with repeat founders, this is the clearest fit in the set.",
                ],
                role_summary="The founding engineer brief is exactly the blend of product ownership, engineering depth, and founder proximity you want.",
                location_summary="London and fully in-person is the cleanest match with your stated preference for being close to the decision-makers.",
                compensation_summary="For an early founding engineer role, the stated upside is unusually strong and clearly aligned with your appetite for high-leverage bets.",
                skills_summary="This is almost a direct mirror of your preferred stack and operating style, from product iteration to backend systems and agent work.",
                culture_summary="The pace, standards, and ambition level read like a real builder environment, not a comfortable feature factory.",
                display_order=2,
                created_at=now,
            ),
        ]
        session.add_all(jobs)

        recommendations = [
            RecommendationSnapshotTable(
                id="rec-uplane",
                candidate_profile_id="candidate-karl",
                job_id="job-uplane",
                summary="Strong founder-fit for a technical early-stage builder.",
                team_fit_summary="The strongest part of Uplane is the founder mix: commercial sharpness on one side and deep technical judgment on the other.",
                score_label="strong-fit",
                score_breakdown={
                    "jack": {"tone": None},
                    "role": {"tone": None},
                    "location": {"tone": None},
                    "compensation": {"tone": "yellow"},
                    "skills": {"tone": None},
                    "culture": {"tone": None},
                    "team": {"tone": None},
                },
                created_at=now,
            ),
            RecommendationSnapshotTable(
                id="rec-plato",
                candidate_profile_id="candidate-karl",
                job_id="job-plato",
                summary="Good fit with slightly softer location and compensation signals.",
                team_fit_summary="Plato feels strongest if you value founders with domain understanding and direct exposure to the end customer workflow.",
                score_label="good-fit",
                score_breakdown={
                    "jack": {"tone": "yellow"},
                    "role": {"tone": None},
                    "location": {"tone": "yellow"},
                    "compensation": {"tone": "yellow"},
                    "skills": {"tone": None},
                    "culture": {"tone": None},
                    "team": {"tone": None},
                },
                created_at=now,
            ),
            RecommendationSnapshotTable(
                id="rec-jacknjill",
                candidate_profile_id="candidate-karl",
                job_id="job-jacknjill",
                summary="Best overall fit for a founder-first, stack-aligned builder seat.",
                team_fit_summary="This is the cleanest founder-fit story in the demo: repeat builders, strong traction history, and direct access from day one.",
                score_label="best-fit",
                score_breakdown={
                    "jack": {"tone": None},
                    "role": {"tone": None},
                    "location": {"tone": None},
                    "compensation": {"tone": None},
                    "skills": {"tone": None},
                    "culture": {"tone": None},
                    "team": {"tone": None},
                },
                created_at=now,
            ),
        ]
        session.add_all(recommendations)

        research = [
            ResearchSnapshotTable(
                id="research-uplane",
                entity_type="company",
                entity_id="company-uplane",
                provider="exa",
                query="Uplane founders recent traction background",
                summary="Seeded research snapshot for Uplane. The strongest public signal is founder credibility and proximity to company-building decisions.",
                citations=[
                    {"title": "Uplane founder profile", "url": "https://example.com/uplane/founders"},
                    {"title": "Uplane company note", "url": "https://example.com/uplane/company"},
                ],
                raw_payload={"status": "seeded"},
                fetched_at=now,
            ),
            ResearchSnapshotTable(
                id="research-plato",
                entity_type="company",
                entity_id="company-plato",
                provider="exa",
                query="Plato founders recent traction background",
                summary="Seeded research snapshot for Plato. The strongest public signal is domain grounding and founder-led product judgment.",
                citations=[
                    {"title": "Plato founder profile", "url": "https://example.com/plato/founders"},
                    {"title": "Plato company note", "url": "https://example.com/plato/company"},
                ],
                raw_payload={"status": "seeded"},
                fetched_at=now,
            ),
            ResearchSnapshotTable(
                id="research-jacknjill",
                entity_type="company",
                entity_id="company-jacknjill",
                provider="exa",
                query="Jack & Jill founders recent traction background",
                summary="Seeded research snapshot for Jack & Jill. The strongest public signal is repeat-founder execution and close founder access for the first engineer.",
                citations=[
                    {"title": "Jack & Jill founder profile", "url": "https://example.com/jacknjill/founders"},
                    {"title": "Jack & Jill company note", "url": "https://example.com/jacknjill/company"},
                ],
                raw_payload={"status": "seeded"},
                fetched_at=now,
            ),
        ]
        session.add_all(research)

        session.commit()
        print("Seeded JacknJill demo data.")
    finally:
        session.close()


if __name__ == "__main__":
    seed()
