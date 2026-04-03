from __future__ import annotations

from fastapi import Depends

from app.core.config import Settings, get_settings


def get_demo_candidate_id(settings: Settings = Depends(get_settings)) -> str:
    return settings.demo_candidate_id
