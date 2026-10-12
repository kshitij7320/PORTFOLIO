export interface TechBadge {
  name: string;
  category: 'core' | 'frontend' | 'backend' | 'database' | 'infra' | 'tools';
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

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  status: 'current' | 'completed';
  highlights: string[];
  metrics: string[];
  tags: string[];
}

export interface TerminalCommandOutput {
  command: string;
  output: string | React.ReactNode;
  timestamp: string;
}
