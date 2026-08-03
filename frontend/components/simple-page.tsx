"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { FormEvent, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { LanguageChart } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card, SectionTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export function RepositoriesPageClient() {
  const { data, isLoading } = useQuery({ queryKey: ["repositories"], queryFn: api.repositories });
  return (
    <AppShell>
      <Header title="Repositories" subtitle="Connect, scan, and understand engineering systems." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <SectionTitle title="Connect Repository" eyebrow="git" />
          <input className="mb-3 w-full rounded-md border border-border bg-white/8 px-3 py-2 text-sm outline-none" placeholder="https://github.com/org/repo" />
          <Button className="w-full">Connect Repository</Button>
          <div className="mt-4 rounded-md border border-dashed border-border p-6 text-center text-sm text-muted">Upload ZIP for offline hackathon demo scanning</div>
        </Card>
        <div className="grid gap-4 lg:col-span-2">
          {isLoading ? <Card>Loading repositories...</Card> : data?.map((repo) => (
            <Card key={repo.id}>
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <p className="text-lg font-semibold">{repo.name}</p>
                  <p className="mt-1 text-sm text-muted">{repo.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">{repo.frameworks.map((item) => <span key={item} className="rounded-md bg-white/8 px-2 py-1 text-xs">{item}</span>)}</div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <Stat label="Files" value={repo.stats.files} />
                  <Stat label="APIs" value={repo.stats.apis} />
                  <Stat label="Migrations" value={repo.stats.migrations} />
                  <Stat label="Health" value={repo.health_score} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

export function ArchitecturePageClient() {
  const { data } = useQuery({ queryKey: ["architecture"], queryFn: api.architecture });
  const tree = data?.folder_tree as Record<string, unknown> | undefined;
  const graph = data?.dependency_graph as { nodes?: string[]; edges?: string[][] } | undefined;
  return (
    <AppShell>
      <Header title="Architecture" subtitle="System overview, dependency graph, technology stack, and detected services." />
      <div className="grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
        <Card>
          <SectionTitle title="System Overview" eyebrow="explanation" />
          <p className="text-muted">{String(data?.overview ?? "Loading architecture...")}</p>
          <div className="mt-6 grid gap-3">{(data?.technology_stack as string[] | undefined)?.map((tech) => <span key={tech} className="rounded-md border border-border bg-white/8 px-3 py-2 text-sm">{tech}</span>)}</div>
        </Card>
        <Card>
          <SectionTitle title="Dependency Graph" eyebrow="map" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{graph?.nodes?.map((node) => <div key={node} className="rounded-lg border border-border bg-white/6 p-4 text-center text-sm">{node}</div>)}</div>
          <p className="mt-4 text-sm text-muted">{String(data?.explanation ?? "")}</p>
        </Card>
      </div>
      <Card className="mt-4">
        <SectionTitle title="Folder Tree" eyebrow="codebase" />
        <div className="grid gap-2 md:grid-cols-4">{Object.keys(tree ?? {}).map((folder) => <div key={folder} className="rounded-md bg-white/8 px-3 py-2 font-mono text-sm">{folder}</div>)}</div>
      </Card>
    </AppShell>
  );
}

export function DecisionsPageClient() {
  const { data } = useQuery({ queryKey: ["decisions"], queryFn: api.decisions });
  return (
    <AppShell>
      <Header title="Engineering Decisions" subtitle="A searchable memory of why the system changed." />
      <div className="space-y-4">{data?.map((decision) => (
        <Card key={decision.id}>
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-lg font-semibold">{decision.title}</p>
              <p className="mt-1 text-sm text-muted">{decision.summary}</p>
              <p className="mt-3 text-sm">{decision.reason}</p>
              <div className="mt-3 flex flex-wrap gap-2">{decision.affected_files.map((file) => <span key={file} className="rounded-md bg-white/8 px-2 py-1 font-mono text-xs">{file}</span>)}</div>
            </div>
            <div className="rounded-md border border-border bg-white/6 px-3 py-2 text-sm text-muted">{Math.round(decision.confidence * 100)}% confidence</div>
          </div>
        </Card>
      ))}</div>
    </AppShell>
  );
}

export function ChatPageClient() {
  const [message, setMessage] = useState("Explain our payment architecture.");
  const [answer, setAnswer] = useState("");
  const mutation = useMutation({ mutationFn: () => api.chat(message), onSuccess: (data) => setAnswer(data.answer) });
  return (
    <AppShell>
      <Header title="AI Chat" subtitle="Ask questions across commits, architecture, files, decisions, and generated docs." />
      <Card>
        <div className="min-h-72 rounded-lg border border-border bg-[#0b111c] p-5">
          <p className="mb-4 text-sm text-muted">Try: Which files should I modify to add OAuth?</p>
          {answer ? <p className="whitespace-pre-wrap text-ink">{answer}</p> : <p className="text-muted">The AI answer will appear here.</p>}
        </div>
        <form className="mt-4 flex gap-3" onSubmit={(event: FormEvent) => { event.preventDefault(); mutation.mutate(); }}>
          <input value={message} onChange={(event) => setMessage(event.target.value)} className="min-w-0 flex-1 rounded-md border border-border bg-white/8 px-3 py-2 outline-none" />
          <Button disabled={mutation.isPending}><Send size={16} />Ask</Button>
        </form>
      </Card>
    </AppShell>
  );
}

export function BugInvestigatorPageClient() {
  const [description, setDescription] = useState("Checkout fails after JWT refresh for returning customers.");
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const mutation = useMutation({ mutationFn: () => api.bugAnalysis({ description }), onSuccess: setResult });
  return (
    <AppShell>
      <Header title="Bug Investigator" subtitle="Correlate a bug report with recent commits and risky decisions." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} className="h-56 w-full rounded-md border border-border bg-white/8 p-3 outline-none" />
          <Button className="mt-4" onClick={() => mutation.mutate()} disabled={mutation.isPending}><Sparkles size={16} />Investigate</Button>
        </Card>
        <Card>
          <SectionTitle title="AI Analysis" eyebrow="root cause" />
          <pre className="whitespace-pre-wrap rounded-md bg-[#0b111c] p-4 text-sm text-muted">{result ? JSON.stringify(result, null, 2) : "Run an investigation to see likely cause, confidence, affected files, suggested fix, relevant commits, and risk level."}</pre>
        </Card>
      </div>
    </AppShell>
  );
}

export function DocumentationPageClient() {
  const [doc, setDoc] = useState("onboarding");
  const [content, setContent] = useState("");
  const mutation = useMutation({ mutationFn: () => api.generateDocs(doc), onSuccess: (data) => setContent(data.content) });
  return (
    <AppShell>
      <Header title="Documentation" subtitle="Generate README, API docs, architecture notes, onboarding, database, and folder docs." />
      <Card>
        <div className="flex flex-wrap gap-2">{["readme", "api", "architecture", "onboarding", "database", "folder"].map((item) => <Button key={item} variant={doc === item ? "primary" : "secondary"} onClick={() => setDoc(item)}>{item}</Button>)}</div>
        <Button className="mt-4" onClick={() => mutation.mutate()} disabled={mutation.isPending}>Generate Docs</Button>
        <pre className="mt-5 min-h-80 whitespace-pre-wrap rounded-lg bg-[#0b111c] p-5 text-sm text-muted">{content || "Generated documentation will appear here."}</pre>
      </Card>
    </AppShell>
  );
}

export function SettingsPageClient() {
  return (
    <AppShell>
      <Header title="Settings" subtitle="Demo authentication, AI provider, repository scanning, and workspace preferences." />
      <div className="grid gap-4 md:grid-cols-2">
        {["Demo Login", "OpenAI Responses API", "Repository Scanning", "Decision Confidence"].map((title) => <Card key={title}><p className="font-semibold">{title}</p><p className="mt-2 text-sm text-muted">Configured for hackathon demos with production-oriented extension points.</p></Card>)}
      </div>
    </AppShell>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="mb-6"><p className="text-sm font-medium text-mint">EDI Platform</p><h1 className="mt-2 text-3xl font-semibold md:text-4xl">{title}</h1><p className="mt-2 max-w-2xl text-muted">{subtitle}</p></div>;
}

function Stat({ label, value }: { label: string; value?: number }) {
  return <div className="rounded-md bg-white/8 p-3"><p className="text-xs text-muted">{label}</p><p className="text-lg font-semibold">{value ?? 0}</p></div>;
}
