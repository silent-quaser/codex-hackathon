"use client";

import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Check, Database, GitBranch, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
  ["Repository Understanding", "Scans languages, frameworks, folders, APIs, dependencies, auth, database, and migrations.", GitBranch],
  ["Decision Memory", "Turns commits into searchable engineering decisions with reason, impact, risk, and confidence.", BrainCircuit],
  ["AI Investigation", "Answers architecture, bug, onboarding, and refactoring questions using repository context.", MessageSquare]
] as const;

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#070b12] text-ink">
      <section className="grid-bg relative min-h-[88vh] overflow-hidden border-b border-border">
        <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-border bg-white/8 px-3 py-2 text-sm text-muted"><Sparkles size={16} className="text-mint" /> The AI Memory Layer for Software Engineering Teams</div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">Engineering Decision Intelligence</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">Ask why a system changed, which files matter, and how architecture works without spelunking commits, tickets, docs, or chat history.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard"><Button><ArrowRight size={16} />Open Dashboard</Button></Link>
              <Link href="/chat"><Button variant="secondary">Ask the AI</Button></Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-lg p-5">
            <div className="mb-4 flex items-center justify-between"><span className="text-sm text-muted">Architecture Memory Graph</span><span className="rounded-md bg-mint px-2 py-1 text-xs font-semibold text-slate-950">Live</span></div>
            <div className="grid grid-cols-2 gap-3">
              {["Commits", "Decisions", "Services", "Docs", "Files", "Incidents"].map((node, index) => <div key={node} className="rounded-lg border border-border bg-white/8 p-5" style={{ transform: `translateY(${index % 2 ? 16 : 0}px)` }}><Database className="mb-6 text-mint" size={22} /><p className="font-medium">{node}</p><p className="mt-1 text-sm text-muted">indexed context</p></div>)}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-4 md:grid-cols-3">{features.map(([title, copy, Icon]) => <div key={title} className="glass rounded-lg p-6"><Icon className="mb-8 text-mint" /><h2 className="text-xl font-semibold">{title}</h2><p className="mt-3 text-sm text-muted">{copy}</p></div>)}</div>
      </section>
      <section className="border-y border-border bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2">
          <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-mint">Benefits</p><h2 className="mt-3 text-3xl font-semibold">A decision system that makes teams faster during onboarding, planning, and incidents.</h2></div>
          <div className="grid gap-3">{["Reduce architecture archaeology", "Explain risky commits instantly", "Generate docs from living context", "Help new engineers find the right files"].map((item) => <p key={item} className="flex items-center gap-3 text-muted"><Check size={18} className="text-mint" />{item}</p>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {["Free", "Pro"].map((plan, index) => <div key={plan} className="glass rounded-lg p-6"><ShieldCheck className="text-mint" /><h2 className="mt-5 text-2xl font-semibold">{plan}</h2><p className="mt-2 text-muted">{index === 0 ? "Hackathon-ready repository memory for small teams." : "Advanced AI context, history, and workspace controls."}</p><p className="mt-8 text-4xl font-semibold">{index === 0 ? "$0" : "$19"}<span className="text-base text-muted">/seat</span></p></div>)}
        </div>
      </section>
      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted">Engineering Decision Intelligence. Built for the one-day AI hackathon sprint.</footer>
    </main>
  );
}
