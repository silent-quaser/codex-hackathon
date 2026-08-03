export type Repository = {
  id: number;
  name: string;
  description: string;
  url: string;
  domain: string;
  languages: Array<{ name: string; value: number }>;
  frameworks: string[];
  package_manager: string;
  health_score: number;
  risk_score: number;
  complexity_score: number;
  documentation_coverage: number;
  folder_tree: Record<string, unknown>;
  dependency_graph: { nodes?: string[]; edges?: string[][] };
  stats: Record<string, number>;
};

export type Decision = {
  id: number;
  title: string;
  summary: string;
  reason: string;
  impact: string;
  risk: string;
  affected_files: string[];
  date: string;
  author: string;
  confidence: number;
};

export type Dashboard = {
  repositories: Repository[];
  recent_decisions: Decision[];
  metrics: { health: number; risk: number; complexity: number; documentation: number };
  insights: string[];
};
