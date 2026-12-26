import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  FileText,
  Mail,
  Activity,
  Workflow,
  Sparkles,
  FolderGit2,
  Briefcase,
  ExternalLink,
  Command,
  ArrowRight,
  Check,
  X,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/Icons';
import { PERSONAL_INFO } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

interface CommandItem {
  id: string;
  title: string;
  category: 'Actions' | 'Navigation' | 'External';
  icon: React.ReactNode;
  shortcut?: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onOpenContact,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToCell = (id: string) => {
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add subtle temporary pulse border
      element.classList.add('ring-2', 'ring-indigo-500');
      setTimeout(() => element.classList.remove('ring-2', 'ring-indigo-500'), 1500);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
      onClose();
    }, 1200);
  };

  const commands: CommandItem[] = [
    {
      id: 'resume',
      title: 'Download / View Resume',
      category: 'Actions',
      icon: <FileText className="w-4 h-4 text-indigo-400" />,
      shortcut: '↵',
      action: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'copy-email',
      title: copiedEmail ? 'Copied to Clipboard!' : 'Copy Email Address',
      category: 'Actions',
      icon: copiedEmail ? (
        <Check className="w-4 h-4 text-emerald-400" />
      ) : (
        <Mail className="w-4 h-4 text-indigo-400" />
      ),
      shortcut: '⌘C',
      action: copyEmail,
    },
    {
      id: 'jump-projects',
      title: 'Jump to Flagship Projects (Shodh a Code, StockPulse, AI-Battle, FinanceIQ)',
      category: 'Navigation',
      icon: <FolderGit2 className="w-4 h-4 text-indigo-400" />,
      action: () => scrollToCell('projects-cell'),
    },
    {
      id: 'jump-experience',
      title: 'Jump to Work Experience (Freelance SDE & Coding Club India)',
      category: 'Navigation',
      icon: <Briefcase className="w-4 h-4 text-emerald-400" />,
      action: () => scrollToCell('experience-cell'),
    },
    {
      id: 'jump-moodify',
      title: 'Jump to Moodify: Real-Time AI Emotion Music Engine',
      category: 'Navigation',
      icon: <Sparkles className="w-4 h-4 text-indigo-400" />,
      action: () => scrollToCell('moodify-cell'),
    },
    {
      id: 'jump-arch',
      title: 'Jump to System Architecture Viewer',
      category: 'Navigation',
      icon: <Workflow className="w-4 h-4 text-emerald-400" />,
      action: () => scrollToCell('architecture-cell'),
    },
    {
      id: 'jump-telemetry',
      title: 'Jump to Cluster Telemetry & Scale Metrics',
      category: 'Navigation',
      icon: <Activity className="w-4 h-4 text-cyan-400" />,
      action: () => scrollToCell('telemetry-cell'),
    },
    {
      id: 'jump-dsa',
      title: 'Jump to Algorithmic Competencies (500+ Solved)',
      category: 'Navigation',
      icon: <FileText className="w-4 h-4 text-amber-400" />,
      action: () => scrollToCell('dsa-cell'),
    },
    {
      id: 'financeiq-live',
      title: 'Open FinanceIQ Live Analytics Dashboard',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-emerald-400" />,
      action: () => {
        window.open('https://finance-frontend-demo-pro.netlify.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'shodh-repo',
      title: 'Open Shodh a Code Repo (NestJS + Docker Sandbox Judge)',
      category: 'External',
      icon: <GithubIcon className="w-4 h-4 text-zinc-300" />,
      action: () => {
        window.open('https://github.com/kshitij7320/Backend-Assessment', '_blank');
        onClose();
      },
    },
    {
      id: 'github',
      title: `Visit GitHub Profile (@kshitij7320 • ${PERSONAL_INFO.repoCount} Repos)`,
      category: 'External',
      icon: <GithubIcon className="w-4 h-4 text-zinc-300" />,
      action: () => {
        window.open(PERSONAL_INFO.github, '_blank');
        onClose();
      },
    },
    {
      id: 'linkedin',
      title: 'Visit LinkedIn Profile',
      category: 'External',
      icon: <LinkedinIcon className="w-4 h-4 text-indigo-400" />,
      action: () => {
        window.open(PERSONAL_INFO.linkedin, '_blank');
        onClose();
      },
    },
  ];

  const filtered = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Global keydown listeners for Escape and Arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-zinc-900 border border-white/15 shadow-2xl shadow-black/80 overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-zinc-950/60">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search sections..."
                className="flex-1 bg-transparent border-none text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-0 font-sans"
              />
              <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded border border-white/10">
                ESC
              </kbd>
              <button
                onClick={onClose}
                className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
                aria-label="Close Command Palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-500 font-mono">
                  No matching command found for "{query}"
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-indigo-600/20 text-white border border-indigo-500/40'
                          : 'text-zinc-300 hover:bg-zinc-800/60 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-lg bg-zinc-800/80 border border-white/5">
                          {cmd.icon}
                        </div>
                        <span className="text-xs sm:text-sm font-medium">{cmd.title}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase">
                          {cmd.category}
                        </span>
                        {cmd.shortcut && (
                          <kbd className="text-[10px] font-mono bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-white/5">
                            {cmd.shortcut}
                          </kbd>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-4 py-2 border-t border-white/5 bg-zinc-950/40 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Execute</span>
              </div>
              <span className="text-indigo-400">Kshitij Himanshu // Portfolio Core</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
