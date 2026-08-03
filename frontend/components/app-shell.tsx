import { BrainCircuit, Bug, Database, FileText, GitBranch, Home, Landmark, MessageSquare, Settings } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const nav = [
  ["Dashboard", "/dashboard", Home],
  ["Repositories", "/repositories", GitBranch],
  ["Architecture", "/architecture", Database],
  ["Decisions", "/decisions", Landmark],
  ["Bug Investigator", "/bug-investigator", Bug],
  ["AI Chat", "/chat", MessageSquare],
  ["Documentation", "/documentation", FileText],
  ["Settings", "/settings", Settings]
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#070b12] text-ink">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-border bg-[#080d16]/95 p-5 lg:block">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-mint text-slate-950"><BrainCircuit size={20} /></span>
          <span>
            <span className="block text-sm font-semibold">EDI</span>
            <span className="text-xs text-muted">Decision Memory</span>
          </span>
        </Link>
        <nav className="space-y-1">
          {nav.map(([label, href, Icon]) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted transition hover:bg-white/8 hover:text-ink">
              <Icon size={17} />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="lg:pl-64">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
