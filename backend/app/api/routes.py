from datetime import datetime

from fastapi import APIRouter, Depends, File, UploadFile
from fastapi.encoders import jsonable_encoder
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.entities import Decision, Document, Repository
from app.schemas.dto import BugAnalysisRequest, ChatRequest, DecisionOut, GenerateDocsRequest, RepositoryConnect, RepositoryOut, RepositoryScanRequest
from app.services.ai_service import AIService
from app.services.context_builder import repository_context
from app.services.repository_analyzer import RepositoryAnalyzer

router = APIRouter()


@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)) -> dict:
    repos = db.query(Repository).all()
    decisions = db.query(Decision).order_by(Decision.date.desc()).limit(8).all()
    return jsonable_encoder({
        "repositories": repos,
        "recent_decisions": decisions,
        "metrics": {
            "health": round(sum(r.health_score for r in repos) / len(repos)),
            "risk": round(sum(r.risk_score for r in repos) / len(repos)),
            "complexity": round(sum(r.complexity_score for r in repos) / len(repos)),
            "documentation": round(sum(r.documentation_coverage for r in repos) / len(repos)),
        },
        "insights": [
            "Authentication and payment boundaries have the highest decision density.",
            "Documentation coverage is improving, but migrations need stronger ownership notes.",
            "Redis dependencies should be included in onboarding and incident runbooks.",
        ],
    })


@router.get("/repositories", response_model=list[RepositoryOut])
def repositories(db: Session = Depends(get_db)) -> list[Repository]:
    return db.query(Repository).all()


@router.post("/repository/connect", response_model=RepositoryOut)
def connect_repository(payload: RepositoryConnect, db: Session = Depends(get_db)) -> Repository:
    repo = Repository(name=payload.name or payload.url.rstrip("/").split("/")[-1], description="Connected repository awaiting deep scan.", url=payload.url, domain="Connected", languages=[], frameworks=[], folder_tree={}, dependency_graph={}, stats={})
    db.add(repo)
    db.commit()
    db.refresh(repo)
    return repo


@router.post("/repository/upload")
async def upload_repository(file: UploadFile = File(...)) -> dict:
    return {"filename": file.filename, "status": "uploaded", "message": "ZIP upload accepted for demo scanning."}


@router.post("/repository/scan")
def scan_repository(payload: RepositoryScanRequest, db: Session = Depends(get_db)) -> dict:
    repo = db.get(Repository, payload.repository_id) if payload.repository_id else db.query(Repository).first()
    if not repo:
        return {"error": "Repository not found"}
    if payload.local_path:
        analysis = RepositoryAnalyzer().analyze_path(payload.local_path)
        for key, value in analysis.items():
            setattr(repo, key, value)
        repo.health_score = 86
        repo.risk_score = 27
        db.commit()
    return jsonable_encoder({"repository": repo, "analysis": repository_context(db, repo.id)})


@router.get("/architecture")
def architecture(repository_id: int | None = None, db: Session = Depends(get_db)) -> dict:
    context = repository_context(db, repository_id)
    return {
        "overview": f"{context.get('name')} is organized around API entry points, domain services, persistence, and integration adapters.",
        "folder_tree": context.get("folder_tree", {}),
        "dependency_graph": context.get("dependency_graph", {}),
        "technology_stack": context.get("frameworks", []),
        "detected_services": ["API Gateway", "Auth", "Domain Services", "Database", "Background Jobs"],
        "explanation": "The graph highlights the highest-risk change paths: authentication touches API middleware, payment flows touch service orchestration, and migrations touch persistence contracts.",
    }


@router.get("/decisions", response_model=list[DecisionOut])
def decisions(repository_id: int | None = None, db: Session = Depends(get_db)) -> list[Decision]:
    query = db.query(Decision)
    if repository_id:
        query = query.filter(Decision.repository_id == repository_id)
    return query.order_by(Decision.date.desc()).all()


@router.post("/chat")
def chat(payload: ChatRequest, db: Session = Depends(get_db)) -> dict:
    context = repository_context(db, payload.repository_id)
    return {"answer": AIService().chat(payload.message, context), "context_used": context.get("name")}


@router.post("/bug-analysis")
def bug_analysis(payload: BugAnalysisRequest, db: Session = Depends(get_db)) -> dict:
    context = repository_context(db, payload.repository_id)
    return AIService().bug_analysis(payload.description, payload.stack_trace, context)


@router.post("/generate-docs")
def generate_docs(payload: GenerateDocsRequest, db: Session = Depends(get_db)) -> dict:
    context = repository_context(db, payload.repository_id)
    content = AIService().generate_docs(payload.doc_type, context)
    doc = Document(repository_id=context.get("id"), title=f"{payload.doc_type.title()} Documentation", doc_type=payload.doc_type, content=content, updated_at=datetime.utcnow())
    db.add(doc)
    db.commit()
    return {"title": doc.title, "doc_type": doc.doc_type, "content": content}
