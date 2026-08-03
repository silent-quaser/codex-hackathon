from pathlib import Path
from tempfile import TemporaryDirectory

from git import Repo


LANGUAGE_EXTENSIONS = {
    ".py": "Python",
    ".ts": "TypeScript",
    ".tsx": "TypeScript",
    ".js": "JavaScript",
    ".go": "Go",
    ".java": "Java",
    ".sql": "SQL",
}


class RepositoryAnalyzer:
    def analyze_path(self, path: str) -> dict:
        root = Path(path)
        files = [p for p in root.rglob("*") if p.is_file() and ".git" not in p.parts]
        language_counts: dict[str, int] = {}
        for file in files:
            language = LANGUAGE_EXTENSIONS.get(file.suffix.lower())
            if language:
                language_counts[language] = language_counts.get(language, 0) + 1

        total = sum(language_counts.values()) or 1
        languages = [{"name": name, "value": round(count * 100 / total)} for name, count in language_counts.items()]
        names = {p.name for p in files}
        frameworks = self._detect_frameworks(names)
        package_manager = self._detect_package_manager(names)

        return {
            "languages": languages or [{"name": "Unknown", "value": 100}],
            "frameworks": frameworks,
            "package_manager": package_manager,
            "folder_tree": self._folder_tree(root),
            "dependency_graph": self._dependency_graph(frameworks),
            "stats": {"files": len(files), "apis": self._count_matches(files, ["router", "route", "endpoint"]), "migrations": self._count_matches(files, ["migration", "alembic"]), "contributors": 1},
        }

    def analyze_git_url(self, url: str) -> dict:
        with TemporaryDirectory() as tmp:
            Repo.clone_from(url, tmp, depth=1)
            return self.analyze_path(tmp)

    def _detect_frameworks(self, names: set[str]) -> list[str]:
        frameworks = []
        if "next.config.js" in names or "next.config.ts" in names:
            frameworks.append("Next.js")
        if "main.py" in names or "requirements.txt" in names:
            frameworks.append("FastAPI")
        if "prisma.schema" in names:
            frameworks.append("Prisma")
        if "docker-compose.yml" in names:
            frameworks.append("Docker")
        return frameworks or ["Service-oriented app"]

    def _detect_package_manager(self, names: set[str]) -> str:
        if "pnpm-lock.yaml" in names:
            return "pnpm"
        if "yarn.lock" in names:
            return "yarn"
        if "package-lock.json" in names:
            return "npm"
        if "poetry.lock" in names:
            return "poetry"
        if "requirements.txt" in names:
            return "pip"
        return "unknown"

    def _folder_tree(self, root: Path) -> dict:
        tree: dict = {}
        for path in root.iterdir():
            if path.name.startswith("."):
                continue
            tree[path.name] = {} if path.is_dir() else "file"
        return tree

    def _dependency_graph(self, frameworks: list[str]) -> dict:
        nodes = ["api", "domain", "database", *[f.lower().replace(".", "") for f in frameworks]]
        return {"nodes": nodes, "edges": [["api", "domain"], ["domain", "database"]]}

    def _count_matches(self, files: list[Path], needles: list[str]) -> int:
        return sum(1 for file in files if any(needle in str(file).lower() for needle in needles))
