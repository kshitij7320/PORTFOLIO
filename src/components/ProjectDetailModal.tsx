import React, { useEffect, useRef, useState } from 'react';
import { ShowcaseProject } from '../types';
import { Badge } from './ui/Badge';
import { GithubIcon } from './ui/Icons';
import {
  X,
  ExternalLink,
  Code2,
  Copy,
  Check,
  CheckCircle2,
  Cpu,
  Calendar,
} from 'lucide-react';

interface ProjectDetailModalProps {
  project: ShowcaseProject | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Progressive-enhancement fallback for light-dismiss when native closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleCopySnippet = () => {
    if (!project) return;
    navigator.clipboard.writeText(project.codeSnippet.code);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-spec-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        setCopiedCode(false);
        onClose();
      }}
      {...({ closedby: 'any' } as any)}
      className="m-auto w-full max-w-2xl rounded-2xl bg-zinc-900 text-zinc-200 border border-white/15 shadow-2xl p-0 max-h-[88vh] overflow-y-auto print:hidden"
    >
      {project && (
        <div className="flex flex-col">
          {/* Top Bar */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-5 sm:px-6 py-4 border-b border-white/10 bg-zinc-950/95 backdrop-blur-md">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="indigo" size="sm" className="font-mono text-[11px]">
                  {project.badge}
                </Badge>
                <span className="text-[11px] font-mono text-zinc-400 inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-zinc-500" />
                  <span>{project.period}</span>
                </span>
              </div>
              <h1
                id="project-spec-title"
                className="text-base sm:text-lg font-bold text-white tracking-tight"
              >
                {project.title}
              </h1>
            </div>

            <form method="dialog">
              <button
                type="submit"
                value="close"
                autoFocus
                aria-label="Close project architecture modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Modal Body */}
          <div className="p-5 sm:p-6 space-y-5 text-xs sm:text-sm">
            {/* Overview */}
            <p className="text-zinc-300 leading-relaxed">{project.summary}</p>

            {/* Architectural Rationale Callout */}
            <div className="p-3.5 rounded-xl bg-indigo-950/35 border border-indigo-500/30 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                <span>System Design & Trade-Off Rationale</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">
                {project.architectureNote}
              </p>
            </div>

            {/* Key Engineering Deliverables */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-semibold block">
                Production Engineering Highlights
              </span>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Implementation Blueprint Code Block */}
            <div className="rounded-xl bg-zinc-950 border border-white/10 overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-white/8 bg-zinc-900/70">
                <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-300 truncate">
                  <Code2 className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                  <span className="truncate">{project.codeSnippet.label}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-mono uppercase text-zinc-500">
                    {project.codeSnippet.language}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="p-3.5 text-[11px] font-mono text-indigo-200/95 overflow-x-auto leading-relaxed">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>

            {/* Full Tech Stack & Action Bar */}
            <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <Badge
                    key={t}
                    variant="outline"
                    size="sm"
                    className="font-mono text-[10px] py-0.5 px-2"
                  >
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-xs font-mono text-white transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Repo</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/30 text-xs font-mono text-white font-semibold transition-colors"
                  >
                    <span>Launch Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
