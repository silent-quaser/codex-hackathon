import type { Dashboard, Decision, Repository } from "@/types/api";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store"
  });
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export const api = {
  dashboard: () => request<Dashboard>("/dashboard"),
  repositories: () => request<Repository[]>("/repositories"),
  architecture: () => request<Record<string, unknown>>("/architecture"),
  decisions: () => request<Decision[]>("/decisions"),
  chat: (message: string, repositoryId?: number) => request<{ answer: string; context_used: string }>("/chat", { method: "POST", body: JSON.stringify({ message, repository_id: repositoryId }) }),
  bugAnalysis: (payload: { description: string; stack_trace?: string; repository_id?: number }) => request<Record<string, unknown>>("/bug-analysis", { method: "POST", body: JSON.stringify(payload) }),
  generateDocs: (docType: string, repositoryId?: number) => request<{ title: string; content: string }>("/generate-docs", { method: "POST", body: JSON.stringify({ doc_type: docType, repository_id: repositoryId }) }),
  scan: (repositoryId: number) => request<Record<string, unknown>>("/repository/scan", { method: "POST", body: JSON.stringify({ repository_id: repositoryId }) })
};
