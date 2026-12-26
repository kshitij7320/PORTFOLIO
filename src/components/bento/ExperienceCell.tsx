import React, { useState } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { EXPERIENCE_ITEMS } from '../../data/portfolioData';
import { Briefcase, CheckCircle2, ChevronRight, Calendar, ArrowUpRight, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ExperienceCell: React.FC = () => {
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIENCE_ITEMS[0].id);
  const currentExp = EXPERIENCE_ITEMS.find((e) => e.id === activeExpId) || EXPERIENCE_ITEMS[0];

  return (
    <BentoCard
      id="experience-cell"
      ariaLabel="Engineering Experience and Production Shipments"
      colSpan="col-span-1 md:col-span-2 lg:col-span-8"
      rowSpan="lg:row-span-1"
      className="justify-between min-h-[320px]"
      glowColor="rgba(99, 102, 241, 0.2)"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-400">
            <Briefcase className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
              Track Record
            </span>
            <h2 className="text-sm font-semibold text-white">Experience & Engineering Deliverables</h2>
          </div>
        </div>

        {/* Company Switcher Tabs */}
        <div className="flex items-center bg-zinc-950/80 p-0.5 rounded-lg border border-white/10 text-xs font-mono">
          {EXPERIENCE_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveExpId(item.id)}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                activeExpId === item.id
                  ? 'bg-zinc-800 text-white font-medium border border-white/5'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {item.tabLabel || item.company}
            </button>
          ))}
        </div>
      </div>

      {/* Role Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentExp.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="space-y-3 my-auto"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/5 pb-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {currentExp.role}
                </h3>
                {currentExp.status === 'current' && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Active</span>
                  </span>
                )}
              </div>
              <span className="text-xs font-medium text-indigo-400">{currentExp.company}</span>
            </div>
            <span className="text-xs font-mono text-zinc-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{currentExp.period}</span>
            </span>
          </div>

          {/* Highlights Bullets */}
          <ul className="space-y-2 text-xs text-zinc-300">
            {currentExp.highlights.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5 flex-shrink-0">▹</span>
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>

      {/* Quantified Metrics Ribbon */}
      <div className="pt-3 mt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {currentExp.metrics.map((metric, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-950/40 border border-indigo-500/20 text-indigo-300 text-[11px] font-mono"
            >
              <Award className="w-3 h-3 text-indigo-400" />
              <span>{metric}</span>
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1">
          {currentExp.tags.slice(0, 3).map((t) => (
            <Badge key={t} variant="default" size="sm" className="text-[10px] py-0 px-2">
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </BentoCard>
  );
};
