from sqlalchemy.orm import Session

from app.models.entities import Repository


def repository_context(db: Session, repository_id: int | None = None) -> dict:
    repo = db.get(Repository, repository_id) if repository_id else db.query(Repository).first()
    if not repo:
        return {}
    return {
        "id": repo.id,
        "name": repo.name,
        "description": repo.description,
        "domain": repo.domain,
        "languages": repo.languages,
        "frameworks": repo.frameworks,
        "package_manager": repo.package_manager,
        "folder_tree": repo.folder_tree,
        "dependency_graph": repo.dependency_graph,
        "stats": repo.stats,
        "commits": [{"sha": c.sha, "message": c.message, "author": c.author, "date": c.date.isoformat(), "files_changed": c.files_changed, "risk": c.risk} for c in repo.commits[:8]],
        "decisions": [{"title": d.title, "summary": d.summary, "affected_files": d.affected_files, "risk": d.risk, "confidence": d.confidence} for d in repo.decisions[:8]],
    }
