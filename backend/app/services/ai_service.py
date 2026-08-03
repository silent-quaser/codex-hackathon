import json

from openai import OpenAI

from app.core.config import get_settings


SYSTEM_PROMPT = """You are Engineering Decision Intelligence, an expert software architecture memory layer.
Use the supplied repository context. Be specific, cite files and decisions when available, and return concise structured answers suitable for senior engineers."""


class AIService:
    def __init__(self) -> None:
        self.settings = get_settings()
        self.client = OpenAI(api_key=self.settings.openai_api_key) if self.settings.openai_api_key else None

    def chat(self, message: str, context: dict) -> str:
        prompt = f"Repository context:\n{json.dumps(context, default=str)}\n\nQuestion: {message}"
        return self._respond(prompt, self._fallback_chat(message, context))

    def bug_analysis(self, description: str, stack_trace: str, context: dict) -> dict:
        prompt = f"""Analyze this bug and return JSON with likely_cause, confidence, affected_files, suggested_fix, relevant_commits, risk_level.
Context: {json.dumps(context, default=str)}
Bug: {description}
Stack trace: {stack_trace}"""
        fallback = {
            "likely_cause": "A shared authentication or data access change likely altered assumptions in a downstream service.",
            "confidence": 0.82,
            "affected_files": ["app/api/auth.py", "app/services/payments.py"],
            "suggested_fix": "Reproduce with the recent commit range, add a regression test around the failing flow, then isolate token/session handling before touching payment writes.",
            "relevant_commits": [commit.get("sha") for commit in context.get("commits", [])[:2]],
            "risk_level": "medium",
        }
        return self._json(prompt, fallback)

    def generate_docs(self, doc_type: str, context: dict) -> str:
        prompt = f"Generate {doc_type} documentation from this repository context:\n{json.dumps(context, default=str)}"
        return self._respond(prompt, f"# {context.get('name', 'Repository')} {doc_type.title()} Documentation\n\nThis repository uses {', '.join(context.get('frameworks', []))}. Key flows include authentication, persistence, background work, and API orchestration. Review engineering decisions for the reasoning behind risk-sensitive changes.")

    def summarize_commit_as_decision(self, commit: dict, context: dict) -> dict:
        prompt = f"Convert this commit into an engineering decision JSON with title, summary, reason, impact, risk, confidence: {json.dumps(commit)} context={json.dumps(context, default=str)}"
        return self._json(prompt, {"title": commit.get("message", "Engineering change")[:80], "summary": commit.get("message", ""), "reason": "The change improves maintainability or reliability.", "impact": "Touches implementation files and should be validated with focused tests.", "risk": commit.get("risk", "medium"), "confidence": 0.74})

    def _respond(self, prompt: str, fallback: str) -> str:
        if not self.client:
            return fallback
        response = self.client.responses.create(model="gpt-4.1-mini", instructions=SYSTEM_PROMPT, input=prompt)
        return response.output_text

    def _json(self, prompt: str, fallback: dict) -> dict:
        if not self.client:
            return fallback
        response = self.client.responses.create(model="gpt-4.1-mini", instructions=SYSTEM_PROMPT + "\nReturn strict JSON only.", input=prompt)
        try:
            return json.loads(response.output_text)
        except json.JSONDecodeError:
            return fallback

    def _fallback_chat(self, message: str, context: dict) -> str:
        commits = context.get("commits", [])
        decisions = context.get("decisions", [])
        return (
            f"{context.get('name', 'This repository')} is a {context.get('domain', 'software')} system using "
            f"{', '.join(context.get('frameworks', []))}. For '{message}', the strongest signals are "
            f"{len(decisions)} captured decisions and recent commits like {commits[0]['message'] if commits else 'the latest scanned changes'}. "
            "Start from the affected files on the decisions timeline, then verify dependencies in the architecture graph."
        )
