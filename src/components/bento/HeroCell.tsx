import React from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { PERSONAL_INFO, CORE_TECH_BADGES } from '../../data/portfolioData';
import { FileText, Mail, ArrowUpRight, Sparkles, Terminal, Layers, Database, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { motion } from 'motion/react';

interface HeroCellProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  onOpenTerminal: () => void;
}

export const HeroCell: React.FC<HeroCellProps> = ({
  onOpenResume,
  onOpenContact,
  onOpenTerminal,
}) => {
  return (
    <BentoCard
      id="hero-cell"
      ariaLabel="Hero Profile and Engineering Identity"
      colSpan="col-span-1 md:col-span-2 lg:col-span-8"
      rowSpan="lg:row-span-2"
      className="justify-between min-h-[460px] md:min-h-[500px]"
      glowColor="rgba(99, 102, 241, 0.2)"
    >
      {/* Top Header Row: Status Badge & Mini Tech Stack Meta */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          {/* Pulsing emerald live status badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-medium tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{PERSONAL_INFO.status}</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-800/60 border border-white/10 text-zinc-400 text-xs font-mono">
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </div>

        <button
          onClick={onOpenTerminal}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900/80 border border-white/10 hover:border-indigo-500/40 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-colors"
          title="Open mini-terminal"
        >
          <Terminal className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">cli:ready</span>
          <kbd className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400 border border-white/5">⌘K</kbd>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="space-y-4 my-auto">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-widest font-mono text-indigo-400 font-semibold">
              // Full-Stack SDE • MERN, NestJS & GenAI • {PERSONAL_INFO.experience}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 font-medium max-w-2xl leading-relaxed">
            {PERSONAL_INFO.headline}
          </p>
        </div>

        <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed font-normal">
          Architecting responsive React & TypeScript SPAs, scalable Node.js / Express.js / NestJS backends,
          PostgreSQL & MongoDB schemas, Redis (ioredis) caching, hardened Docker sandboxes, and LangChain / LangGraph RAG workflows serving 30,000+ users.
        </p>

        {/* Tech Stack Badge Ribbon */}
        <div className="pt-2">
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-zinc-400" />
            <span>Core Engineering Stack</span>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {CORE_TECH_BADGES.slice(0, 10).map((tech) => (
              <Badge
                key={tech.name}
                variant="default"
                className="hover:border-indigo-500/40 hover:text-indigo-200 transition-colors py-1 px-3 text-xs"
              >
                {tech.name}
              </Badge>
            ))}
            <Badge variant="outline" className="text-zinc-400 font-mono py-1 px-2.5 text-xs">
              +Docker • LangGraph • RAG
            </Badge>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar: CTAs & Social Quick Links */}
      <div className="pt-6 mt-6 border-t border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="md"
            icon={<FileText className="w-4 h-4" />}
            onClick={onOpenResume}
            className="flex-1 sm:flex-initial"
          >
            Download Resume
          </Button>
          <Button
            variant="secondary"
            size="md"
            icon={<Mail className="w-4 h-4 text-indigo-400" />}
            onClick={onOpenContact}
            className="flex-1 sm:flex-initial"
          >
            Contact Me
          </Button>
        </div>

        <div className="flex items-center justify-end gap-2 text-xs font-mono text-zinc-400">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/60 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-all flex items-center gap-1.5"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/60 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-all flex items-center gap-1.5"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </a>
        </div>
      </div>
    </BentoCard>
  );
};
