import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ShieldCheck, Terminal, Cpu, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-white/10 bg-zinc-950/90 py-10 px-4 sm:px-6 lg:px-8 text-xs font-mono text-zinc-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Column: Developer credentials & Status */}
        <div className="space-y-1.5 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-white font-semibold">
            <span>{PERSONAL_INFO.name}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-indigo-400">{PERSONAL_INFO.title}</span>
          </div>
          <p className="text-zinc-400 text-[11px]">
            Full-Stack SDE (MERN, TypeScript, NestJS, PostgreSQL, Redis, Docker & LangGraph/RAG) • B.Tech ECE &apos;25.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-2 pt-1 text-[10px] text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>IMMEDIATE JOINER (≤15 DAYS) • {PERSONAL_INFO.repoCount} REPOS • SLA: 99.9%</span>
          </div>
        </div>

        {/* Center: Cryptographic hash */}
        <div className="text-center space-y-1 text-[11px] text-zinc-400 bg-zinc-900/60 py-2 px-4 rounded-xl border border-white/5">
          <div className="flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>GPG Fingerprint: {PERSONAL_INFO.pgpKey}</span>
          </div>
          <div className="text-zinc-400">Commit: {PERSONAL_INFO.commitHash}</div>
        </div>

        {/* Right: Scroll to top & keyboard trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/5 text-[11px] text-zinc-400">
            <span>Press</span>
            <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 font-bold text-[10px]">
              ⌘K
            </kbd>
            <span>anywhere</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-all cursor-pointer"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
