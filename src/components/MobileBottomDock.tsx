import React from 'react';
import { Command, FileText, Mail, ArrowUp } from 'lucide-react';

interface MobileBottomDockProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const MobileBottomDock: React.FC<MobileBottomDockProps> = ({
  onOpenCommandPalette,
  onOpenResume,
  onOpenContact,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside aria-label="Mobile Navigation Dock" className="fixed bottom-4 inset-x-4 z-40 sm:hidden">
      <div className="bg-zinc-900/90 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl p-2 flex items-center justify-around gap-2">
        <button
          onClick={onOpenCommandPalette}
          className="flex-1 flex flex-col items-center justify-center min-h-[44px] min-w-[44px] py-1 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer text-[10px] font-mono"
          aria-label="Open Command Palette"
        >
          <Command className="w-4 h-4 text-indigo-400 mb-0.5" />
          <span>Cmd+K</span>
        </button>

        <button
          onClick={onOpenResume}
          className="flex-1 flex flex-col items-center justify-center min-h-[44px] min-w-[44px] py-1 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer text-[10px] font-mono"
          aria-label="View Resume"
        >
          <FileText className="w-4 h-4 text-emerald-400 mb-0.5" />
          <span>Resume</span>
        </button>

        <button
          onClick={onOpenContact}
          className="flex-1 flex flex-col items-center justify-center min-h-[44px] min-w-[44px] py-1 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer text-[10px] font-mono"
          aria-label="Contact Email"
        >
          <Mail className="w-4 h-4 text-cyan-400 mb-0.5" />
          <span>Contact</span>
        </button>

        <button
          onClick={scrollToTop}
          className="flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-1 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
