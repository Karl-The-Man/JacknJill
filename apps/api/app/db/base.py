from __future__ import annotations

from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    pass


# Import tables for metadata registration.
from app.db.tables.agent import AgentRunTable, ToolCallTable  # noqa: E402,F401
from app.db.tables.candidate import CandidateProfileTable  # noqa: E402,F401
from app.db.tables.company import CompanyTable, PersonTable, ResearchSnapshotTable  # noqa: E402,F401
from app.db.tables.conversation import ConversationTable, MessageTable  # noqa: E402,F401
from app.db.tables.job import JobTable, RecommendationSnapshotTable  # noqa: E402,F401
