import React from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { INSTA_SCALED_PROJECT } from '../../data/portfolioData';
import { Share2, ShieldAlert, Image as ImageIcon, Zap, ArrowUpRight, Database } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

export const InstaScaledCaseStudyCell: React.FC = () => {
  return (
    <BentoCard
      id="insta-scaled-cell"
      ariaLabel="Insta-Like Scaled Social Platform Architecture"
      colSpan="col-span-1 md:col-span-1 lg:col-span-6"
      rowSpan="lg:row-span-1"
      className="justify-between min-h-[340px]"
      glowColor="rgba(56, 189, 248, 0.15)"
    >
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
              <Share2 className="w-3 h-3 text-cyan-400" />
              <span>{INSTA_SCALED_PROJECT.badge}</span>
            </span>
          </div>

          <a
            href={INSTA_SCALED_PROJECT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg bg-zinc-800/60 hover:bg-zinc-700/80 border border-white/10 text-zinc-300 hover:text-white transition-all inline-flex items-center gap-1 text-xs font-mono"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Repo</span>
          </a>
        </div>

        <h3 className="text-lg font-bold text-white tracking-tight">
          {INSTA_SCALED_PROJECT.title}
        </h3>
        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
          {INSTA_SCALED_PROJECT.tagline}
        </p>
      </div>

      {/* Architectural Highlights Breakdown */}
      <div className="grid grid-cols-2 gap-2 my-auto">
        <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 space-y-1">
          <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Payload Pipeline</span>
          </div>
          <span className="text-base font-bold font-mono text-white block">-35% Size</span>
          <p className="text-[10px] text-zinc-400 font-mono leading-tight">
            Multer buffer streaming + ImageKit automated WebP transcoding.
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 space-y-1">
          <div className="flex items-center gap-1.5 text-indigo-400 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Auth Blacklisting</span>
          </div>
          <span className="text-base font-bold font-mono text-white block">-38% Exploits</span>
          <p className="text-[10px] text-zinc-400 font-mono leading-tight">
            Redis in-memory token invalidation on concurrent signouts.
          </p>
        </div>
      </div>

      {/* Tech Stack Ribbon & Footer */}
      <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {INSTA_SCALED_PROJECT.tags.slice(0, 5).map((t) => (
            <Badge key={t} variant="outline" size="sm" className="text-[11px] font-mono py-0.5 px-2">
              {t}
            </Badge>
          ))}
        </div>
        <span className="text-[11px] font-mono text-emerald-400">8 Endpoints Shipped</span>
      </div>
    </BentoCard>
  );
};
