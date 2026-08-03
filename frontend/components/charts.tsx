"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const colors = ["#5eead4", "#fb7185", "#fbbf24", "#a78bfa", "#60a5fa"];

export function LanguageChart({ data }: { data: Array<{ name: string; value: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie data={data} innerRadius={54} outerRadius={88} paddingAngle={4} dataKey="value">
          {data.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}
        </Pie>
        <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(148,163,184,.18)", borderRadius: 8 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function CommitChart() {
  const data = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((name, index) => ({ name, commits: [12, 18, 9, 24, 31, 16][index] }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="commitFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#5eead4" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#5eead4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(148,163,184,.12)" vertical={false} />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(148,163,184,.18)", borderRadius: 8 }} />
        <Area type="monotone" dataKey="commits" stroke="#5eead4" fill="url(#commitFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function RiskBarChart({ metrics }: { metrics: Record<string, number> }) {
  const data = Object.entries(metrics).map(([name, value]) => ({ name, value }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data}>
        <CartesianGrid stroke="rgba(148,163,184,.12)" vertical={false} />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(148,163,184,.18)", borderRadius: 8 }} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#a78bfa" />
      </BarChart>
    </ResponsiveContainer>
  );
}
