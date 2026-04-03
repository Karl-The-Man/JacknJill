from __future__ import annotations

from datetime import datetime
from typing import Any

from sqlalchemy import DateTime, ForeignKey, String, Text, func
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class JobTable(Base):
    __tablename__ = "jobs"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    company_id: Mapped[str] = mapped_column(ForeignKey("companies.id"), nullable=False, index=True)
    role_title: Mapped[str] = mapped_column(String(255), nullable=False)
    posted_label: Mapped[str] = mapped_column(String(100), nullable=False)
    job_post_url: Mapped[str] = mapped_column(String(255), nullable=False)
    location_label: Mapped[str] = mapped_column(String(255), nullable=False)
    compensation_label: Mapped[str] = mapped_column(String(255), nullable=False)
    jack_summary: Mapped[list[str]] = mapped_column(JSONB, nullable=False, default=list)
    role_summary: Mapped[str] = mapped_column(Text, nullable=False)
    location_summary: Mapped[str] = mapped_column(Text, nullable=False)
    compensation_summary: Mapped[str] = mapped_column(Text, nullable=False)
    skills_summary: Mapped[str] = mapped_column(Text, nullable=False)
    culture_summary: Mapped[str] = mapped_column(Text, nullable=False)
    display_order: Mapped[int] = mapped_column(nullable=False, default=0)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )


class RecommendationSnapshotTable(Base):
    __tablename__ = "recommendation_snapshots"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    candidate_profile_id: Mapped[str] = mapped_column(
        ForeignKey("candidate_profiles.id"), nullable=False, index=True
    )
    job_id: Mapped[str] = mapped_column(ForeignKey("jobs.id"), nullable=False, index=True)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    team_fit_summary: Mapped[str] = mapped_column(Text, nullable=False)
    score_label: Mapped[str] = mapped_column(String(100), nullable=False)
    score_breakdown: Mapped[dict[str, Any]] = mapped_column(JSONB, nullable=False, default=dict)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
