import React, { useState, useRef, useEffect } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { PERSONAL_INFO, CORE_TECH_BADGES } from '../../data/portfolioData';
import { Terminal, CornerDownLeft, Sparkles, Command, Check, Copy } from 'lucide-react';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system';
  content: React.ReactNode;
}

interface TerminalCommandCellProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const TerminalCommandCell: React.FC<TerminalCommandCellProps> = ({
  onOpenCommandPalette,
  onOpenResume,
  onOpenContact,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'system',
      content: 'Kshitij Himanshu v2.4.0 (x86_64-node-distributed)',
    },
    {
      id: 'init-2',
      type: 'system',
      content: 'Type "help" for executable system commands, or press ⌘K.',
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    const newHistory: TerminalLine[] = [
      ...history,
      {
        id: `input-${Date.now()}`,
        type: 'input',
        content: `$ ${cmd}`,
      },
    ];

    switch (cleanCmd) {
      case 'help':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-1 text-zinc-300">
              <div>Available commands:</div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-indigo-300">
                <span>• whoami</span>
                <span>• cat skills.json</span>
                <span>• run-healthcheck</span>
                <span>• view-contact</span>
                <span>• resume</span>
                <span>• clear</span>
              </div>
            </div>
          ),
        });
        break;

      case 'whoami':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title} (${PERSONAL_INFO.status})`,
        });
        break;

      case 'cat skills.json':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="font-mono text-zinc-300 text-[11px] bg-zinc-950/80 p-2 rounded border border-white/5">
              {JSON.stringify(
                {
                  languages: ['JavaScript', 'TypeScript', 'Python'],
                  core: ['React.js', 'Node.js', 'Express.js'],
                  data: ['Redis', 'MongoDB'],
                  infra: ['Docker', 'AWS'],
                },
                null,
                2
              )}
            </div>
          ),
        });
        break;

      case 'run-healthcheck':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="text-emerald-400 font-mono text-[11px] space-y-0.5">
              <div>[✓] Redis In-Memory Cache: 0.8ms (Operational)</div>
              <div>[✓] Express Microservices: 12.4ms (Operational)</div>
              <div>[✓] MongoDB Persistence: 18.6ms (Operational)</div>
              <div>Status: ALL_SERVICES_HEALTHY (99.9% SLA)</div>
            </div>
          ),
        });
        break;

      case 'view-contact':
        onOpenContact();
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: `Email: ${PERSONAL_INFO.email} | GitHub: ${PERSONAL_INFO.github}`,
        });
        break;

      case 'resume':
        onOpenResume();
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: 'Opening resume modal and PDF triggers...',
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case '':
        break;

      default:
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: `zsh: command not found: "${cmd}". Type "help" or click ⌘K.`,
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      handleCommand(inputVal);
    }
  };

  return (
    <BentoCard
      id="terminal-cell"
      ariaLabel="Interactive Terminal and Command Palette Trigger"
      colSpan="col-span-1 md:col-span-1 lg:col-span-6"
      rowSpan="lg:row-span-1"
      className="justify-between min-h-[340px]"
      glowColor="rgba(99, 102, 241, 0.2)"
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-2">
        <div className="flex items-center gap-2">
          {/* Mac style dots */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-mono text-zinc-400 ml-1">kshitij@distributed-core:~</span>
        </div>

        {/* Global Shortcut Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-zinc-800/80 hover:bg-indigo-600/30 border border-white/10 hover:border-indigo-500/40 text-[11px] font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
        >
          <Command className="w-3 h-3 text-indigo-400" />
          <span>Cmd + K</span>
        </button>
      </div>

      {/* Terminal Console Output Scroll Area */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="flex-1 overflow-y-auto max-h-[180px] space-y-1.5 font-mono text-xs pr-1 select-text cursor-text"
      >
        {history.map((line) => (
          <div
            key={line.id}
            className={`${
              line.type === 'input'
                ? 'text-indigo-400 font-semibold'
                : line.type === 'system'
                ? 'text-zinc-500 text-[11px]'
                : 'text-zinc-300'
            }`}
          >
            {line.content}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Embedded Command Input Form */}
      <form onSubmit={onSubmit} className="pt-2 mt-2 border-t border-white/5 flex items-center gap-2">
        <span className="text-indigo-400 font-mono text-xs select-none">❯</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type 'whoami' or 'run-healthcheck'..."
          className="flex-1 bg-transparent border-none text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-0"
        />
        <button
          type="submit"
          className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
          title="Run command"
        >
          <CornerDownLeft className="w-3 h-3" />
        </button>
      </form>
    </BentoCard>
  );
};
