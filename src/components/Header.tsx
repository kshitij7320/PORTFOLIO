import React, { useState, useEffect } from 'react';
import { Terminal, Command, FileText, Activity, Layers, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeaderProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCommandPalette,
  onOpenResume,
  onOpenContact,
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' IST'
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-zinc-950/70 border-b border-white/8 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 p-[1px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
              <div className="w-full h-full bg-zinc-950 rounded-[11px] flex items-center justify-center font-mono font-bold text-xs text-white">
                KH
              </div>
            </div>
            <div>
              <span className="text-sm font-bold text-white block tracking-tight leading-none">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] font-mono text-indigo-400 block tracking-wider leading-none mt-1">
                // FULL-STACK SDE • GENAI
              </span>
            </div>
          </button>

          {/* Live UTC/IST Clock */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-900/80 border border-white/5 text-[11px] font-mono text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{timeStr || '00:00:00 IST'}</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-xs font-mono text-zinc-400">
          <button
            type="button"
            onClick={() => scrollToSection('moodify-cell')}
            className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            // moodify
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('architecture-cell')}
            className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            // architecture
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('projects-cell')}
            className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            // projects
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('dsa-cell')}
            className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            // dsa
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('experience-cell')}
            className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            // experience
          </button>
        </nav>

        {/* Quick Action Tools */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Cmd + K Search Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-white/10 hover:border-indigo-500/40 text-xs font-mono text-zinc-300 transition-all cursor-pointer shadow-sm"
            title="Search commands (Cmd+K)"
          >
            <Command className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-white/10">
              ⌘K
            </kbd>
          </button>

          {/* Resume Modal Action */}
          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 border border-indigo-400/30 text-white text-xs font-medium transition-all shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          {/* Contact quick button */}
          <button
            onClick={onOpenContact}
            className="inline-flex sm:hidden items-center p-2 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white"
            aria-label="Contact"
          >
            <FileText className="w-4 h-4 text-indigo-400" />
          </button>
        </div>
      </div>
    </header>
  );
};
