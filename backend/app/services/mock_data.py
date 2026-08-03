from datetime import datetime, timedelta

from sqlalchemy.orm import Session

from app.models.entities import Commit, Decision, Document, Repository


def seed_demo_data(db: Session) -> None:
    if db.query(Repository).count():
        return

    repos = [
        Repository(
            name="FinLedger API",
            description="A fintech ledger and payments API handling payouts, risk checks, and account reconciliation.",
            url="https://github.com/demo/finledger-api",
            domain="Fintech",
            languages=[{"name": "Python", "value": 58}, {"name": "TypeScript", "value": 27}, {"name": "SQL", "value": 15}],
            frameworks=["FastAPI", "PostgreSQL", "Redis", "Celery", "Stripe"],
            package_manager="poetry",
            health_score=91,
            risk_score=22,
            complexity_score=54,
            documentation_coverage=78,
            folder_tree={"app": {"api": {}, "services": {}, "models": {}, "workers": {}}, "migrations": {}, "tests": {}},
            dependency_graph={"nodes": ["api", "ledger", "risk", "redis", "postgres", "stripe"], "edges": [["api", "ledger"], ["ledger", "postgres"], ["risk", "redis"], ["ledger", "stripe"]]},
            stats={"files": 428, "commits": 1264, "apis": 38, "migrations": 44, "contributors": 14},
        ),
        Repository(
            name="CareBridge Platform",
            description="HIPAA-aware patient intake, scheduling, and care-plan workflow platform.",
            url="https://github.com/demo/carebridge",
            domain="Healthcare",
            languages=[{"name": "TypeScript", "value": 72}, {"name": "Python", "value": 18}, {"name": "SQL", "value": 10}],
            frameworks=["Next.js", "FastAPI", "Prisma", "PostgreSQL", "Auth.js"],
            package_manager="pnpm",
            health_score=84,
            risk_score=31,
            complexity_score=61,
            documentation_coverage=69,
            folder_tree={"apps": {"web": {}, "api": {}}, "packages": {"ui": {}, "validators": {}}, "docs": {}},
            dependency_graph={"nodes": ["web", "api", "auth", "postgres", "notifications"], "edges": [["web", "api"], ["api", "auth"], ["api", "postgres"], ["api", "notifications"]]},
            stats={"files": 612, "commits": 884, "apis": 51, "migrations": 29, "contributors": 9},
        ),
        Repository(
            name="AtlasCart Commerce",
            description="Composable e-commerce storefront with inventory, checkout, and fulfillment integrations.",
            url="https://github.com/demo/atlascart",
            domain="E-commerce",
            languages=[{"name": "TypeScript", "value": 81}, {"name": "Go", "value": 11}, {"name": "SQL", "value": 8}],
            frameworks=["Next.js", "tRPC", "PostgreSQL", "Redis", "Shopify"],
            package_manager="npm",
            health_score=76,
            risk_score=43,
            complexity_score=68,
            documentation_coverage=55,
            folder_tree={"app": {"checkout": {}, "products": {}, "admin": {}}, "services": {"inventory": {}, "pricing": {}}, "db": {}},
            dependency_graph={"nodes": ["storefront", "checkout", "inventory", "pricing", "redis", "postgres"], "edges": [["storefront", "checkout"], ["checkout", "pricing"], ["checkout", "inventory"], ["inventory", "postgres"], ["pricing", "redis"]]},
            stats={"files": 735, "commits": 1430, "apis": 45, "migrations": 63, "contributors": 17},
        ),
    ]
    db.add_all(repos)
    db.flush()

    titles = [
        ("Switched session tokens to signed JWT rotation", "JWT auth now uses short-lived access tokens and rotating refresh tokens."),
        ("Added Redis-backed risk cache", "Risk scoring stores hot account lookups in Redis to reduce checkout latency."),
        ("Split payment orchestration from ledger writes", "Payment provider calls no longer run inside ledger transaction boundaries."),
        ("Introduced migration guardrails", "Database migrations now require reversible scripts and owner review."),
    ]
    for repo in repos:
        for i, (title, summary) in enumerate(titles):
            when = datetime.utcnow() - timedelta(days=i * 9 + repo.id)
            files = ["app/api/auth.py", "app/services/payments.py"] if i % 2 == 0 else ["app/services/risk.py", "migrations/2026_07_add_indexes.sql"]
            db.add(Commit(repository_id=repo.id, sha=f"{repo.id}{i}a9c7e{i}f", message=summary, author=["Nora Chen", "Arjun Rao", "Maya Singh", "Leo Park"][i], date=when, files_changed=files, risk=["low", "medium", "high", "medium"][i]))
            db.add(Decision(repository_id=repo.id, title=title, summary=summary, reason="The team optimized reliability, security, and operational clarity for a high-traffic production workflow.", impact="Improves developer onboarding and reduces incident diagnosis time while touching shared service boundaries.", risk=["low", "medium", "high", "medium"][i], affected_files=files, date=when, author=["Nora Chen", "Arjun Rao", "Maya Singh", "Leo Park"][i], confidence=0.78 + i * 0.04))
        db.add(Document(repository_id=repo.id, title=f"{repo.name} Onboarding Guide", doc_type="onboarding", content=f"# {repo.name}\n\nThis service is organized around API adapters, domain services, persistence, and background workflows. Start with the architecture page, then inspect decisions linked to authentication, payments, and database migrations."))
    db.commit()
