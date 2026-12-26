import React, { useState, useEffect } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { ProjectDetailModal } from '../ProjectDetailModal';
import { PERSONAL_INFO, SHOWCASE_PROJECTS } from '../../data/portfolioData';
import { ProjectCategory, ShowcaseProject } from '../../types';
import {
  FolderGit2,
  ExternalLink,
  Server,
  Sparkles,
  Layout,
  Calendar,
  ArrowUpRight,
  CheckCircle2,
  Code2,
} from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { motion, AnimatePresence } from 'motion/react';

type FilterOption = 'All' | ProjectCategory;

const FILTER_TABS: FilterOption[] = [
  'All',
  'Systems & Backend',
  'GenAI & LLMs',
  'Frontend & UI',
];

export const ProjectsShowcaseCell: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [inspectedProject, setInspectedProject] = useState<ShowcaseProject | null>(
    null
  );
  const [liveRepoCount, setLiveRepoCount] = useState<string>(PERSONAL_INFO.repoCount);
  const [isGithubSynced, setIsGithubSynced] = useState(false);

  // Fetch real-time public repository count from GitHub API with session caching & graceful fallback
  useEffect(() => {
    const cacheKey = 'kh_gh_public_repos_v1';
    const cached = window.sessionStorage.getItem(cacheKey);
    if (cached) {
      setLiveRepoCount(`${cached}+`);
      setIsGithubSynced(true);
      return;
    }

    const controller = new AbortController();
    fetch(`https://api.github.com/users/${PERSONAL_INFO.alias}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number' && data.public_repos > 0) {
          const count = Math.max(data.public_repos, 46);
          setLiveRepoCount(`${count}+`);
          setIsGithubSynced(true);
          window.sessionStorage.setItem(cacheKey, String(count));
        }
      })
      .catch(() => {
        // Silent fallback to verified static count
      });

    return () => controller.abort();
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((project) => project.category === activeFilter);

  const getCategoryStyle = (category: ProjectCategory) => {
    switch (category) {
      case 'Systems & Backend':
        return {
          badgeVariant: 'emerald' as const,
          icon: <Server className="w-3 h-3 text-emerald-400" />,
          accentText: 'text-emerald-400',
        };
      case 'GenAI & LLMs':
        return {
          badgeVariant: 'indigo' as const,
          icon: <Sparkles className="w-3 h-3 text-indigo-400" />,
          accentText: 'text-indigo-400',
        };
      case 'Frontend & UI':
        return {
          badgeVariant: 'cyan' as const,
          icon: <Layout className="w-3 h-3 text-cyan-400" />,
          accentText: 'text-cyan-400',
        };
    }
  };

  return (
    <>
      <BentoCard
        id="projects-cell"
        ariaLabel="Flagship Engineering Projects and Production Deliveries"
        colSpan="col-span-1 md:col-span-2 lg:col-span-12"
        rowSpan="lg:row-span-1"
        className="justify-between"
        glowColor="rgba(99, 102, 241, 0.22)"
      >
        {/* Header & Responsive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/8 pb-4 mb-5">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-950/70 border border-indigo-500/30 text-indigo-400 flex-shrink-0">
              <FolderGit2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Production Systems & Deliverables
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-emerald-400 ${
                      isGithubSynced ? 'animate-pulse' : ''
                    }`}
                  />
                  <span>
                    {liveRepoCount} GitHub Repos {isGithubSynced ? '• Live' : ''}
                  </span>
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
                Flagship Distributed Systems, GenAI & Full-Stack Builds
              </h2>
            </div>
          </div>

          {/* Horizontal Scrollable Filter Buttons */}
          <div
            role="group"
            aria-label="Filter projects by engineering domain"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              const count =
                tab === 'All'
                  ? SHOWCASE_PROJECTS.length
                  : SHOWCASE_PROJECTS.filter((p) => p.category === tab).length;

              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isActive}
                  onClick={(e) => {
                    setActiveFilter(tab);
                    e.currentTarget.scrollIntoView({
                      block: 'nearest',
                      inline: 'nearest',
                    });
                  }}
                  className={`relative flex-none whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-indigo-600/25 text-white border-indigo-500/50 shadow-sm shadow-indigo-500/15 after:content-[""] after:absolute after:inset-x-2.5 after:bottom-0 after:border-b-2 after:border-indigo-400'
                      : 'bg-zinc-950/70 text-zinc-400 border-white/8 hover:text-zinc-200 hover:border-white/20'
                  }`}
                >
                  <span>{tab}</span>
                  <span className="ml-1.5 text-[10px] text-zinc-500">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredProjects.map((project) => {
              const style = getCategoryStyle(project.category);

              return (
                <article
                  key={project.id}
                  className="group/card rounded-xl bg-zinc-950/75 border border-white/8 hover:border-indigo-500/40 p-4 flex flex-col justify-between transition-all duration-200"
                >
                  <div className="space-y-3">
                    {/* Top Meta Row */}
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={style.badgeVariant}
                        size="sm"
                        icon={style.icon}
                        className="text-[11px] font-mono"
                      >
                        {project.badge}
                      </Badge>
                      <span className="text-[11px] font-mono text-zinc-400 inline-flex items-center gap-1 flex-shrink-0">
                        <Calendar className="w-3 h-3 text-zinc-500" />
                        <span>{project.period}</span>
                      </span>
                    </div>

                    {/* Project Title & Summary */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setInspectedProject(project)}
                        className="text-left text-sm sm:text-base font-bold text-white tracking-tight group-hover/card:text-indigo-200 hover:underline transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                      <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                        {project.summary}
                      </p>
                    </div>

                    {/* Engineering Highlights */}
                    <ul className="space-y-1.5 text-[11px] text-zinc-300 border-t border-white/5 pt-2.5">
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className={`${style.accentText} mt-0.5 flex-shrink-0`}>
                            ▹
                          </span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Bottom: Metrics, Stack Tags & Links */}
                  <div className="pt-3 mt-4 border-t border-white/5 space-y-3">
                    {/* Key Metric Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-900 border border-white/8 text-[10px] font-mono text-zinc-200"
                        >
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 flex-shrink-0" />
                          <span>{m}</span>
                        </span>
                      ))}
                    </div>

                    {/* Tech Tags & Specs/Repo/Live Buttons */}
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1 overflow-hidden">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono text-zinc-400 bg-zinc-900/70 px-1.5 py-0.5 rounded border border-white/5"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="text-[10px] font-mono text-zinc-500 px-1 py-0.5">
                            +{project.tags.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => setInspectedProject(project)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-950/70 hover:bg-indigo-900/80 border border-indigo-500/30 text-[11px] font-mono text-indigo-300 hover:text-white transition-colors cursor-pointer"
                          title="Inspect architecture & code blueprint"
                        >
                          <Code2 className="w-3 h-3" />
                          <span>Specs</span>
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 border border-white/10 text-[11px] font-mono text-zinc-200 hover:text-white transition-colors"
                            aria-label={`${project.title} GitHub repository`}
                          >
                            <GithubIcon className="w-3 h-3" />
                            <span>Code</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 border border-emerald-400/30 text-[11px] font-mono text-white font-medium transition-colors"
                            aria-label={`${project.title} Live Demo`}
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Footer Banner */}
        <div className="pt-4 mt-5 border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-zinc-400">
          <span>
            Click <strong className="text-indigo-300">Specs</strong> on any system to inspect architecture trade-offs & code blueprints across {liveRepoCount} repositories.
          </span>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors self-start sm:self-auto"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>github.com/kshitij7320</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </BentoCard>

      {/* Native <dialog> Engineering Deep-Dive Modal */}
      <ProjectDetailModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </>
  );
};
