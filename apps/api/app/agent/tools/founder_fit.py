from __future__ import annotations

from app.domains.jobs.schemas import JobResponse


def compose_founder_fit_response(
    *,
    candidate_context: dict[str, object],
    job: JobResponse,
    research_summary: str,
) -> str:
    motivations = ", ".join(candidate_context.get("motivations", []))
    founder_names = ", ".join(founder.name for founder in job.tabs["team"].founders)

    return (
        f"{job.company} looks strong because {founder_names} create a real founder-led environment. "
        f"The role already matches your target profile on scope, and the team tab is the differentiator: {job.tabs['team'].fit_summary} "
        f"Your stated motivations are {motivations}. "
        f"From the cached research layer: {research_summary}"
    )
