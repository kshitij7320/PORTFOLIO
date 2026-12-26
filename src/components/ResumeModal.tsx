import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  Download,
  Copy,
  Check,
  Briefcase,
  ExternalLink,
  Phone,
  Globe,
  Award,
  GraduationCap,
} from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_INFO,
  EXPERIENCE_ITEMS,
  INSTA_SCALED_PROJECT,
  MOODIFY_PROJECT,
  PERSONAL_INFO,
  SHOWCASE_PROJECTS,
  TECHNICAL_SKILLS_MATRIX,
} from '../data/portfolioData';
import { Button } from './ui/Button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const buildPlainResume = () => {
    const expText = EXPERIENCE_ITEMS.map(
      (exp) =>
        `${exp.role} | ${exp.company} (${exp.period})\n${exp.highlights
          .map((h) => `  • ${h}`)
          .join('\n')}`
    ).join('\n\n');

    const projectsText = [
      `${SHOWCASE_PROJECTS[0].title} (${SHOWCASE_PROJECTS[0].githubUrl})\n  • ${SHOWCASE_PROJECTS[0].summary}`,
      `${SHOWCASE_PROJECTS[1].title} (${SHOWCASE_PROJECTS[1].githubUrl})\n  • ${SHOWCASE_PROJECTS[1].summary}`,
      `${SHOWCASE_PROJECTS[2].title} (${SHOWCASE_PROJECTS[2].githubUrl})\n  • ${SHOWCASE_PROJECTS[2].summary}`,
      `${MOODIFY_PROJECT.title} (${MOODIFY_PROJECT.githubUrl})\n  • ${MOODIFY_PROJECT.tagline}`,
      `${INSTA_SCALED_PROJECT.title} (${INSTA_SCALED_PROJECT.githubUrl})\n  • ${INSTA_SCALED_PROJECT.tagline}`,
      `${SHOWCASE_PROJECTS[4].title} (Live: ${SHOWCASE_PROJECTS[4].liveUrl})\n  • ${SHOWCASE_PROJECTS[4].summary}`,
    ].join('\n');

    const certsText = CERTIFICATIONS_LIST.map(
      (c) => `- ${c.title} (${c.issuer}, ${c.date})`
    ).join('\n');

    return `
${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.title} — Full Stack Developer — React.js — Node.js — NestJS — ${PERSONAL_INFO.experience}
${PERSONAL_INFO.status}
Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin} | Portfolio: ${PERSONAL_INFO.portfolioUrl}
Location: ${PERSONAL_INFO.location}

SUMMARY:
${PERSONAL_INFO.summary}

TECHNICAL SKILLS:
- Languages: ${TECHNICAL_SKILLS_MATRIX.languages.join(', ')}
- Frontend: ${TECHNICAL_SKILLS_MATRIX.frontend.join(', ')}
- Backend: ${TECHNICAL_SKILLS_MATRIX.backend.join(', ')}
- Databases & Caching: ${TECHNICAL_SKILLS_MATRIX.databases.join(', ')}
- Generative AI: ${TECHNICAL_SKILLS_MATRIX.genai.join(', ')}
- Cloud, DevOps & Testing: ${TECHNICAL_SKILLS_MATRIX.devopsAndTesting.join(', ')}

WORK EXPERIENCE:
${expText}

KEY PROJECTS:
${projectsText}

EDUCATION:
- ${EDUCATION_INFO.degree}
  ${EDUCATION_INFO.institution}, ${EDUCATION_INFO.location} (${EDUCATION_INFO.period})

CERTIFICATIONS:
${certsText}

ACHIEVEMENTS:
- Solved 500+ Data Structures and Algorithms (DSA) problems across LeetCode (80+), CodeChef (320+), HackerRank (80+), InterviewBit, and SPOJ.
- Published ${PERSONAL_INFO.repoCount} repositories spanning MERN Stack, NestJS + Docker sandbox judge, WAL GST billing, and LangChain/LangGraph/RAG GenAI apps.
    `.trim();
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(buildPlainResume());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const content = buildPlainResume();
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kshitij_Himanshu_FullStack_SDE_Resume.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="resume-modal-wrapper"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto overscroll-contain"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            id="resume-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-4xl rounded-2xl bg-zinc-900 border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-4 border-b border-white/10 bg-zinc-950/80">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-indigo-400">
                  <Briefcase className="w-4 h-4" />
                </span>
                <div>
                  <h2 id="resume-modal-title" className="text-sm font-bold text-white">
                    Curriculum Vitae
                  </h2>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Kshitij Himanshu • Full-Stack SDE • {PERSONAL_INFO.experience}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  icon={
                    copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )
                  }
                  onClick={handleCopyText}
                >
                  {copied ? 'Copied' : 'Copy'}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Download className="w-3.5 h-3.5 text-indigo-400" />}
                  onClick={handleDownloadFile}
                >
                  .MD File
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Printer className="w-3.5 h-3.5" />}
                  onClick={handlePrint}
                >
                  Save PDF
                </Button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors ml-1 cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Document Content */}
            <div
              id="resume-print-sheet"
              className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-zinc-300 font-sans"
            >
              {/* Profile Bio Header */}
              <div className="border-b border-white/10 pb-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {PERSONAL_INFO.name}
                    </h1>
                    <p className="text-indigo-400 font-mono text-sm font-semibold mt-1">
                      {PERSONAL_INFO.title} • {PERSONAL_INFO.subtitle} ({PERSONAL_INFO.experience})
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                    {PERSONAL_INFO.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 mt-3 text-xs font-mono text-zinc-400">
                  <span className="text-zinc-300">{PERSONAL_INFO.location}</span>
                  <span>•</span>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}
                    className="text-emerald-400 hover:text-emerald-300 hover:underline flex items-center gap-1.5 font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{PERSONAL_INFO.phone}</span>
                  </a>
                  <span>•</span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-indigo-300 hover:underline"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <span>•</span>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-300 hover:underline"
                  >
                    github.com/kshitij7320
                  </a>
                  <span>•</span>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-300 hover:underline"
                  >
                    linkedin.com/in/kshitij-himanshu
                  </a>
                  <span>•</span>
                  <a
                    href={PERSONAL_INFO.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-300 hover:underline inline-flex items-center gap-1"
                  >
                    <Globe className="w-3 h-3" />
                    <span>portfoliokshitij.online</span>
                  </a>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="space-y-2">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Executive Summary
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">{PERSONAL_INFO.summary}</p>
              </div>

              {/* Core Competencies Matrix */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Technical Stack Matrix
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-indigo-400 font-bold block mb-1">
                      Languages & Frontend:
                    </span>
                    <span className="text-zinc-300">
                      JavaScript (ES6+, OOP), TypeScript, SQL, React.js, Redux Toolkit, Zustand,
                      Next.js, Tailwind CSS v4, Material UI, SCSS, Vite
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-emerald-400 font-bold block mb-1">
                      Backend & API Engineering:
                    </span>
                    <span className="text-zinc-300">
                      Node.js, Express.js, NestJS, REST APIs, GraphQL, Socket.io / WebSockets,
                      JWT / OAuth / RBAC, Zod, Swagger / OpenAPI
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-cyan-400 font-bold block mb-1">
                      Databases, Caching & GenAI:
                    </span>
                    <span className="text-zinc-300">
                      PostgreSQL 16, MongoDB (Mongoose), Redis (ioredis), MySQL, Pinecone RAG,
                      LangChain, LangGraph, Gemini / Mistral / Cohere, Tavily
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-amber-400 font-bold block mb-1">
                      Cloud, DevOps & Testing:
                    </span>
                    <span className="text-zinc-300">
                      Docker & Docker Compose, AWS (EC2, S3), GitHub Actions CI/CD, Vitest,
                      Supertest, Jest, Postman, Vercel / Netlify / Render, Linux
                    </span>
                  </div>
                </div>
              </div>

              {/* Professional Experience */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Work Experience
                </h3>
                {EXPERIENCE_ITEMS.map((exp) => (
                  <div key={exp.id} className="space-y-1.5 border-l-2 border-indigo-500/40 pl-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white">{exp.role}</span>
                      <span className="text-xs font-mono text-zinc-400">{exp.period}</span>
                    </div>
                    <span className="text-xs text-indigo-400 font-mono block">{exp.company}</span>
                    <ul className="space-y-1 text-xs text-zinc-300 mt-1">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mt-0.5">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Flagship Projects */}
              <div className="space-y-3 border-t border-white/10 pt-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Key Production Projects ({PERSONAL_INFO.repoCount} Repositories)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {[
                    {
                      title: SHOWCASE_PROJECTS[0].title,
                      desc: SHOWCASE_PROJECTS[0].summary,
                      url: SHOWCASE_PROJECTS[0].githubUrl,
                      linkLabel: 'GitHub',
                    },
                    {
                      title: SHOWCASE_PROJECTS[1].title,
                      desc: SHOWCASE_PROJECTS[1].summary,
                      url: SHOWCASE_PROJECTS[1].githubUrl,
                      linkLabel: 'GitHub',
                    },
                    {
                      title: SHOWCASE_PROJECTS[2].title,
                      desc: SHOWCASE_PROJECTS[2].summary,
                      url: SHOWCASE_PROJECTS[2].githubUrl,
                      linkLabel: 'GitHub',
                    },
                    {
                      title: SHOWCASE_PROJECTS[4].title,
                      desc: SHOWCASE_PROJECTS[4].summary,
                      url: SHOWCASE_PROJECTS[4].liveUrl,
                      linkLabel: 'Live Demo',
                    },
                    {
                      title: MOODIFY_PROJECT.title,
                      desc: '15 FPS MediaPipe + WebRTC emotion audio recommender; -25% latency, +40% Redis delivery for 1,000+ concurrent sessions.',
                      url: MOODIFY_PROJECT.githubUrl,
                      linkLabel: 'GitHub',
                    },
                    {
                      title: INSTA_SCALED_PROJECT.title,
                      desc: '30,000+ user social platform across 8 REST APIs (-20% query latency), ImageKit (-35% payload), and Redis JWT blacklisting (-38% unauthorized logins).',
                      url: INSTA_SCALED_PROJECT.githubUrl,
                      linkLabel: 'GitHub',
                    },
                  ].map((proj) => (
                    <div
                      key={proj.title}
                      className="p-3 rounded-xl bg-zinc-950/70 border border-white/5 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-white">{proj.title}</span>
                        {proj.url && (
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-indigo-400 hover:underline flex-shrink-0"
                          >
                            <span>{proj.linkLabel}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">{proj.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Certifications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-4">
                {/* Education */}
                <div className="space-y-2">
                  <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Education</span>
                  </h3>
                  <div className="p-3 rounded-xl bg-zinc-950/70 border border-white/5 space-y-1 text-xs">
                    <span className="font-semibold text-white block">
                      {EDUCATION_INFO.institution}, {EDUCATION_INFO.location}
                    </span>
                    <span className="text-zinc-300 block">{EDUCATION_INFO.degree}</span>
                    <span className="text-indigo-400 font-mono text-[11px] block">
                      {EDUCATION_INFO.period} • {EDUCATION_INFO.mode}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-950/70 border border-white/5 text-xs space-y-1">
                    <span className="font-semibold text-emerald-400 font-mono block text-[11px] uppercase">
                      Algorithmic Achievement
                    </span>
                    <p className="text-zinc-300 text-[11px] leading-relaxed">
                      Solved <strong className="text-white">500+ DSA problems</strong> across
                      LeetCode (80+), CodeChef (320+), HackerRank (80+), InterviewBit, and SPOJ.
                    </p>
                  </div>
                </div>

                {/* Certifications */}
                <div className="space-y-2">
                  <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>Certifications</span>
                  </h3>
                  <ul className="p-3 rounded-xl bg-zinc-950/70 border border-white/5 space-y-2 text-xs">
                    {CERTIFICATIONS_LIST.map((cert) => (
                      <li key={cert.id} className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-zinc-200 font-medium block">{cert.title}</span>
                          <span className="text-[11px] font-mono text-zinc-500">
                            {cert.issuer} • {cert.date}
                          </span>
                        </div>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-indigo-400 hover:underline flex-shrink-0 mt-0.5"
                          >
                            <span>Verify</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
