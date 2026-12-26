import React, { useState, useRef, useEffect } from 'react';
import { BentoCard } from '../ui/BentoCard';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_INFO,
  INSTA_SCALED_PROJECT,
  MOODIFY_PROJECT,
  PERSONAL_INFO,
  SHOWCASE_PROJECTS,
  TECHNICAL_SKILLS_MATRIX,
} from '../../data/portfolioData';
import { CornerDownLeft, Command } from 'lucide-react';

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

const QUICK_CHIPS = [
  { label: 'why-hire', cmd: 'why-hire' },
  { label: 'notice-period', cmd: 'notice-period' },
  { label: 'projects', cmd: 'projects' },
  { label: 'skills.json', cmd: 'cat skills.json' },
  { label: 'certs', cmd: 'certs' },
  { label: 'healthcheck', cmd: 'run-healthcheck' },
  { label: 'clear', cmd: 'clear' },
];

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
      content: 'Kshitij Himanshu v2.7.0 (fullstack-nestjs-genai-core)',
    },
    {
      id: 'init-2',
      type: 'system',
      content: 'Tap any quick command below, type "help", or press ⌘K.',
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const consoleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleContainerRef.current) {
      consoleContainerRef.current.scrollTop = consoleContainerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    if (cleanCmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const newHistory: TerminalLine[] = [
      ...history,
      {
        id: `input-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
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
              <div>Executable commands:</div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-indigo-300">
                <span>• why-hire</span>
                <span>• notice-period</span>
                <span>• projects</span>
                <span>• cat skills.json</span>
                <span>• certs</span>
                <span>• run-healthcheck</span>
                <span>• view-contact</span>
                <span>• resume</span>
              </div>
            </div>
          ),
        });
        break;

      case 'whoami':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title} (${PERSONAL_INFO.experience} • ${PERSONAL_INFO.status})`,
        });
        break;

      case 'why-hire':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-1 text-[11px] text-zinc-200 bg-indigo-950/35 border border-indigo-500/25 rounded-lg p-2">
              <div className="text-emerald-400 font-semibold">
                Why Kshitij Himanshu (Full-Stack SDE):
              </div>
              <div>▹ Shipped production systems serving 30,000+ users (-18% to -40% latency, -12% errors)</div>
              <div>▹ Systems depth: NestJS + PostgreSQL 16 + Hardened Docker Judge & ES2024 WAL GST Engine</div>
              <div>▹ Production GenAI: LangChain, LangGraph multi-LLM judge, Tavily & Pinecone RAG</div>
              <div>▹ Strong CS foundation: 500+ DSA solved across 5 competitive platforms</div>
            </div>
          ),
        });
        break;

      case 'notice-period':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="text-[11px] space-y-0.5 text-emerald-300">
              <div>✓ Availability: Immediate Joiner (15 days or less)</div>
              <div className="text-zinc-300">
                ✓ Roles: Full-Stack SDE, MERN Stack, Backend (Node.js/NestJS), Frontend (React/TS)
              </div>
              <div className="text-zinc-400">
                ✓ Locations: Noida / Delhi NCR, Bangalore, Hyderabad, Gurgaon, Pune, Chennai, Remote
              </div>
            </div>
          ),
        });
        break;

      case 'cat skills.json':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <pre className="font-mono text-zinc-300 text-[10px] bg-zinc-950/80 p-2 rounded border border-white/5 whitespace-pre-wrap">
              {JSON.stringify(
                {
                  languages: TECHNICAL_SKILLS_MATRIX.languages,
                  frontend: ['React.js', 'Redux Toolkit', 'Zustand', 'Next.js', 'Tailwind CSS'],
                  backend: ['Node.js', 'Express.js', 'NestJS', 'Socket.io', 'JWT / RBAC'],
                  databases: ['PostgreSQL 16', 'MongoDB', 'Redis (ioredis)', 'Pinecone'],
                  genai: ['LangChain', 'LangGraph', 'RAG', 'Gemini / Mistral / Cohere'],
                  devops: ['Docker', 'AWS (EC2, S3)', 'Vitest / Supertest', 'GitHub Actions'],
                },
                null,
                2
              )}
            </pre>
          ),
        });
        break;

      case 'projects':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-1 text-[11px] text-zinc-300">
              <div className="text-emerald-400 font-semibold">
                Flagship Production Builds ({PERSONAL_INFO.repoCount} GitHub repos):
              </div>
              <div>• {MOODIFY_PROJECT.title}</div>
              <div>• {INSTA_SCALED_PROJECT.title}</div>
              {SHOWCASE_PROJECTS.map((p) => (
                <div key={p.id}>
                  • {p.title}{' '}
                  {p.liveUrl ? (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-400 underline"
                    >
                      [Live]
                    </a>
                  ) : p.githubUrl ? (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-400 underline"
                    >
                      [Repo]
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          ),
        });
        break;

      case 'certs':
      case 'certifications':
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-1 text-[11px] text-zinc-300">
              <div className="text-indigo-300 font-semibold">
                {EDUCATION_INFO.degree} — {EDUCATION_INFO.institution} ({EDUCATION_INFO.period})
              </div>
              {CERTIFICATIONS_LIST.map((c) => (
                <div key={c.id}>
                  ✓ {c.title} ({c.issuer}, {c.date})
                </div>
              ))}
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
              <div>[✓] NestJS + PostgreSQL 16 + Docker Sandbox Judge: Operational</div>
              <div>[✓] Redis (ioredis) Cache Layer: 0.8ms (Operational)</div>
              <div>[✓] LangGraph / Tavily / Socket.io AI Streams: Operational</div>
              <div>[✓] MongoDB (Mongoose) Persistence: 18.6ms (Operational)</div>
              <div>Status: ALL_SERVICES_HEALTHY (99.9% SLA • 30K+ Users)</div>
            </div>
          ),
        });
        break;

      case 'view-contact':
        onOpenContact();
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: `Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone} | GitHub: ${PERSONAL_INFO.github}`,
        });
        break;

      case 'resume':
        onOpenResume();
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: 'Opening verified Curriculum Vitae & PDF print view...',
        });
        break;

      case '':
        break;

      default:
        newHistory.push({
          id: `out-${Date.now()}`,
          type: 'output',
          content: `zsh: command not found: "${cmd}". Tap a quick chip below or type "help".`,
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
          <span className="text-xs font-mono text-zinc-400 ml-1">kshitij@sde-systems-core:~</span>
        </div>

        {/* Global Shortcut Palette Trigger */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-zinc-800/80 hover:bg-indigo-600/30 border border-white/10 hover:border-indigo-500/40 text-[11px] font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
        >
          <Command className="w-3 h-3 text-indigo-400" />
          <span>Cmd + K</span>
        </button>
      </div>

      {/* Terminal Console Output Scroll Area */}
      <div
        ref={consoleContainerRef}
        onClick={() => inputRef.current?.focus()}
        className="flex-1 overflow-y-auto max-h-[155px] space-y-1.5 font-mono text-xs pr-1 select-text cursor-text"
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
      </div>

      {/* 1-Click Quick Command Pills */}
      <div className="pt-2 mt-2 border-t border-white/5 space-y-2">
        <div
          aria-label="Quick terminal commands"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip.cmd}
              type="button"
              onClick={() => handleCommand(chip.cmd)}
              className="flex-none px-2 py-0.5 rounded-md bg-zinc-950/90 hover:bg-indigo-950/70 border border-white/10 hover:border-indigo-500/40 text-[10px] font-mono text-zinc-300 hover:text-indigo-200 transition-colors cursor-pointer"
            >
              ${chip.label}
            </button>
          ))}
        </div>

        {/* Embedded Command Input Form */}
        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <span className="text-indigo-400 font-mono text-xs select-none">❯</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="tap a chip above or type 'why-hire'..."
            aria-label="Terminal command input"
            className="flex-1 bg-transparent border-none text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            title="Run command"
          >
            <CornerDownLeft className="w-3 h-3" />
          </button>
        </form>
      </div>
    </BentoCard>
  );
};
