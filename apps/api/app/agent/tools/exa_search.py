from __future__ import annotations

from typing import Any


def fetch_company_research(company_name: str, founders: list[str]) -> dict[str, Any]:
    # Intentionally stubbed. Exa's current docs recommend using their dashboard onboarding
    # flow to generate a tested integration snippet rather than hand-rolling the client.
    founder_line = ", ".join(founders) if founders else company_name

    return {
        "provider": "exa",
        "query": f"{company_name} founders recent traction background",
        "summary": (
            f"Seeded research snapshot for {company_name}. The strongest public signal is founder credibility and proximity to company-building decisions around {founder_line}."
        ),
        "citations": [
            {
                "title": f"{company_name} founder profile",
                "url": f"https://example.com/{company_name.lower().replace(' ', '-')}/founders",
                "snippet": f"Background note for {founder_line}.",
            },
            {
                "title": f"{company_name} company note",
                "url": f"https://example.com/{company_name.lower().replace(' ', '-')}/company",
                "snippet": f"Company research placeholder for {company_name}.",
            },
        ],
        "raw_payload": {
            "status": "stubbed",
            "reason": "Live Exa calls are not wired in this environment.",
        },
    }
