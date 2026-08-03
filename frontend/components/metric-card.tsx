import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export function MetricCard({ label, value, tone }: { label: string; value: number; tone: "mint" | "amber" | "coral" | "violet" }) {
  const color = { mint: "text-mint", amber: "text-amber", coral: "text-coral", violet: "text-violet" }[tone];
  return (
    <Card>
      <div className="flex items-start justify-between">
        <p className="text-sm text-muted">{label}</p>
        <ArrowUpRight className={color} size={18} />
      </div>
      <p className={`mt-4 text-4xl font-semibold ${color}`}>{value}</p>
      <div className="mt-4 h-2 rounded-full bg-white/10">
        <div className={`h-2 rounded-full ${tone === "coral" ? "bg-coral" : tone === "amber" ? "bg-amber" : tone === "violet" ? "bg-violet" : "bg-mint"}`} style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </Card>
  );
}
