export interface TechBadge {
  name: string;
  category: 'core' | 'frontend' | 'backend' | 'database' | 'infra' | 'genai' | 'tools';
  icon?: string;
  level?: string;
}

export interface MetricItem {
  label: string;
  value: string;
  change?: string;
  subtext: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  type: 'client' | 'gateway' | 'cache' | 'service' | 'storage';
  latency: string;
  specs: {
    protocol?: string;
    throughput?: string;
    hitRate?: string;
    tradeoff: string;
    description: string;
  };
}

export interface ArchitectureBlueprint {
  id: string;
  tabLabel: string;
  systemName: string;
  slaLabel: string;
  nodes: ArchitectureNode[];
}

export interface ProjectData {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  problem: string;
  solution: string;
  results: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export type ProjectCategory = 'Systems & Backend' | 'GenAI & LLMs' | 'Frontend & UI';

export interface ShowcaseProject {
  id: string;
  title: string;
  period: string;
  category: ProjectCategory;
  badge: string;
  summary: string;
  highlights: string[];
  metrics: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  architectureNote: string;
  codeSnippet: {
    label: string;
    language: string;
    code: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  tabLabel?: string;
  period: string;
  status: 'current' | 'completed';
  highlights: string[];
  metrics: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  mode: string;
}

export interface TerminalCommandOutput {
  command: string;
  output: string | React.ReactNode;
  timestamp: string;
}
