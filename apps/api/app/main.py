from __future__ import annotations

from fastapi import FastAPI

from app.core.config import get_settings
from app.core.logging import configure_logging
from app.domains.candidates.api import router as candidates_router
from app.domains.conversations.api import router as conversations_router
from app.domains.jobs.api import router as jobs_router

configure_logging()
settings = get_settings()

app = FastAPI(title=settings.app_name)
app.include_router(candidates_router)
app.include_router(jobs_router)
app.include_router(conversations_router)


@app.get("/health", tags=["health"])
def healthcheck() -> dict[str, str]:
    return {"status": "ok"}
