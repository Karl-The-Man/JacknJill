from __future__ import annotations

from app.domains.candidates.schemas import CandidateProfileResponse


def build_candidate_context(candidate: CandidateProfileResponse) -> dict[str, object]:
    return {
        "candidate_id": candidate.id,
        "target_roles": candidate.target_roles,
        "location_preferences": candidate.location_preferences,
        "motivations": candidate.motivations,
    }
