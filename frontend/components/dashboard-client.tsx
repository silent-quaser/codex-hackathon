"use client";

import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { CommitChart, LanguageChart, RiskBarChart } from "@/components/charts";
import { MetricCard } from "@/components/metric-card";
import { Card, SectionTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export function DashboardClient() {
  const { data, isLoading, error } = useQuery({ queryKey: ["dashboard"], queryFn: api.dashboard });

  if (isLoading) return <div className="grid gap-4 md:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-36 animate-pulse rounded-lg bg-white/8" />)}</div>;
  if (error || !data) return <Card>Unable to load dashboard. Start the FastAPI server on port 8000.</Card>;

  const activeRepo = data.repositories[0];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-mint">Engineering Decision Intelligence</p>
          <h1 className="mt-2 text-3xl font-semibold md:text-5xl">Repository memory, ready for the next incident.</h1>
        </div>
        <div className="rounded-md border border-border bg-white/8 px-4 py-3 text-sm text-muted">Demo workspace: 3 repositories scanned</div>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Project Health" value={data.metrics.health} tone="mint" />
        <MetricCard label="Risk Score" value={data.metrics.risk} tone="coral" />
        <MetricCard label="Complexity" value={data.metrics.complexity} tone="amber" />
        <MetricCard label="Docs Coverage" value={data.metrics.documentation} tone="violet" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <Card>
          <SectionTitle title="Recent Commit Velocity" eyebrow="activity" />
          <CommitChart />
        </Card>
        <Card>
          <SectionTitle title={`${activeRepo.name} Languages`} eyebrow="composition" />
          <LanguageChart data={activeRepo.languages} />
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle title="Repository Portfolio" eyebrow="repositories" />
          <div className="grid gap-3 md:grid-cols-3">
            {data.repositories.map((repo) => (
              <div key={repo.id} className="rounded-lg border border-border bg-white/6 p-4">
                <p className="font-semibold">{repo.name}</p>
                <p className="mt-2 min-h-16 text-sm text-muted">{repo.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{repo.frameworks.slice(0, 3).map((item) => <span key={item} className="rounded-md bg-white/8 px-2 py-1 text-xs text-muted">{item}</span>)}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle title="AI Insights" eyebrow="memory" />
          <div className="space-y-3">{data.insights.map((insight) => <p key={insight} className="rounded-md bg-white/6 p-3 text-sm text-muted">{insight}</p>)}</div>
        </Card>
      </div>
      <Card>
        <SectionTitle title="Quality Signals" eyebrow="charts" />
        <RiskBarChart metrics={data.metrics} />
      </Card>
      <Card>
        <SectionTitle title="Decision Timeline" eyebrow="recent" />
        <div className="space-y-4">{data.recent_decisions.map((decision) => <div key={decision.id} className="border-l border-mint/50 pl-4"><p className="font-medium">{decision.title}</p><p className="text-sm text-muted">{decision.summary}</p></div>)}</div>
      </Card>
    </motion.div>
  );
}
