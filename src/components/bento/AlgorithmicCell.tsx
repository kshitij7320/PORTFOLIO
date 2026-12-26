import React, { useState } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { DSA_COMPETENCIES } from '../../data/portfolioData';
import { Code2, GitBranch, Cpu, Trophy, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const AlgorithmicCell: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'competencies' | 'distribution'>('competencies');

  return (
    <BentoCard
      id="dsa-cell"
      ariaLabel="Algorithmic and Problem Solving Metrics"
      colSpan="col-span-1 md:col-span-1 lg:col-span-4"
      rowSpan="lg:row-span-1"
      className="justify-between min-h-[260px]"
      glowColor="rgba(16, 185, 129, 0.15)"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
              Algorithms & Logic
            </span>
            <h2 className="text-sm font-semibold text-white">500+ DSA Solved</h2>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex bg-zinc-800/80 p-0.5 rounded-lg border border-white/10 text-[10px] font-mono">
          <button
            onClick={() => setActiveTab('competencies')}
            className={`px-2 py-0.5 rounded transition-colors ${
              activeTab === 'competencies'
                ? 'bg-zinc-700 text-white font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Meters
          </button>
          <button
            onClick={() => setActiveTab('distribution')}
            className={`px-2 py-0.5 rounded transition-colors ${
              activeTab === 'distribution'
                ? 'bg-zinc-700 text-white font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Platforms
          </button>
        </div>
      </div>

      {/* Main View */}
      {activeTab === 'competencies' ? (
        <div className="space-y-2.5 my-auto">
          {DSA_COMPETENCIES.slice(0, 3).map((item) => (
            <div key={item.name} className="group/item">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-300 font-medium group-hover/item:text-white transition-colors">
                  {item.name}
                </span>
                <span className="font-mono text-emerald-400 text-[11px]">
                  {item.score}% <span className="text-zinc-500 text-[10px]">({item.solved})</span>
                </span>
              </div>
              {/* Animated Progress Bar */}
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.score}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Platform Breakdown View */
        <div className="space-y-2 my-auto">
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 text-center">
              <span className="text-base font-bold font-mono text-amber-400 block">80+</span>
              <span className="text-[10px] text-zinc-400 block font-mono">LeetCode</span>
              <span className="text-[9px] text-emerald-400">Top 15%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 text-center">
              <span className="text-base font-bold font-mono text-indigo-400 block">320+</span>
              <span className="text-[10px] text-zinc-400 block font-mono">CodeChef</span>
              <span className="text-[9px] text-zinc-400">3★ Div-2</span>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 text-center">
              <span className="text-base font-bold font-mono text-emerald-400 block">80+</span>
              <span className="text-[10px] text-zinc-400 block font-mono">HackerRank</span>
              <span className="text-[9px] text-amber-400">5★ Problem</span>
            </div>
          </div>
          <div className="px-2.5 py-1.5 rounded-lg bg-zinc-950/60 border border-white/5 text-center text-[10px] font-mono text-zinc-400">
            +20 Solved across <span className="text-zinc-200">InterviewBit</span> & <span className="text-zinc-200">SPOJ</span>
          </div>
        </div>
      )}

      {/* Footer Pill Badges */}
      <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1 text-zinc-400">
          <Trophy className="w-3 h-3 text-amber-400" />
          <span>5 Platforms Verified</span>
        </span>
        <span className="text-indigo-400">B.Tech ECE &apos;25</span>
      </div>
    </BentoCard>
  );
};
