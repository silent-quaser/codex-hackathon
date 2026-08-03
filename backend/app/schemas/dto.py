from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class RepositoryConnect(BaseModel):
    url: str
    name: str | None = None


class RepositoryScanRequest(BaseModel):
    repository_id: int | None = None
    local_path: str | None = None


class ChatRequest(BaseModel):
    message: str
    repository_id: int | None = None


class BugAnalysisRequest(BaseModel):
    description: str
    stack_trace: str = ""
    repository_id: int | None = None


class GenerateDocsRequest(BaseModel):
    repository_id: int | None = None
    doc_type: str = Field(default="onboarding", pattern="^(readme|api|architecture|onboarding|database|folder)$")


class RepositoryOut(BaseModel):
    id: int
    name: str
    description: str
    url: str
    domain: str
    languages: list[Any]
    frameworks: list[Any]
    package_manager: str
    health_score: int
    risk_score: int
    complexity_score: int
    documentation_coverage: int
    folder_tree: dict[str, Any]
    dependency_graph: dict[str, Any]
    stats: dict[str, Any]

    model_config = {"from_attributes": True}


class DecisionOut(BaseModel):
    id: int
    title: str
    summary: str
    reason: str
    impact: str
    risk: str
    affected_files: list[str]
    date: datetime
    author: str
    confidence: float

    model_config = {"from_attributes": True}


class CommitOut(BaseModel):
    sha: str
    message: str
    author: str
    date: datetime
    files_changed: list[str]
    risk: str

    model_config = {"from_attributes": True}
