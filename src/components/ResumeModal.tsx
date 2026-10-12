import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  Download,
  Copy,
  Check,
  Briefcase,
  GraduationCap,
  Award,
  Layers,
  Code2,
  ExternalLink,
  Mail,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE_ITEMS, CORE_TECH_BADGES } from '../data/portfolioData';
import { Button } from './ui/Button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const resumeText = `
${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.title} | ${PERSONAL_INFO.subtitle}
Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}
Location: ${PERSONAL_INFO.location}

CORE STACK:
React.js, Next.js, Node.js, Express.js, MongoDB, Redis, TypeScript, Tailwind CSS, Docker, AWS

QUANTIFIED IMPACT:
- Engineered platforms serving 30,000+ active users with high reliability
- Solved 500+ DSA problems across LeetCode, CodeChef, and HackerRank
- Improved API latency by 18% to 25% across microservices and data pipelines

EXPERIENCE:
- Coding Club India: SDE Intern (Shipped 5 production modules, resolved 15+ async race conditions, decreased error rate by 12%)
- Bluestock Fintech: SDE-1 Intern (Constructed real-time IPO analytics dashboard & stock exchange streaming feeds)

EDUCATION:
- GL Bajaj Institute of Technology and Management: B.Tech (Electronics & Communication)
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-3xl rounded-2xl bg-zinc-900 border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header Toolbar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-950/80">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-indigo-400">
                  <Briefcase className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-white">Curriculum Vitae</h2>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Kshitij Himanshu • Verified SDE Profile
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  onClick={handleCopyText}
                >
                  {copied ? 'Copied' : 'Copy Text'}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  icon={<Printer className="w-3.5 h-3.5" />}
                  onClick={handlePrint}
                >
                  Print / PDF
                </Button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors ml-1 cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Document Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-zinc-300 font-sans print:p-0 print:bg-white print:text-black">
              {/* Profile Bio Header */}
              <div className="border-b border-white/10 pb-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-indigo-400 font-mono text-sm font-semibold mt-1">
                  {PERSONAL_INFO.title} • {PERSONAL_INFO.subtitle}
                </p>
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
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-indigo-300 hover:underline">
                    {PERSONAL_INFO.email}
                  </a>
                  <span>•</span>
                  <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-indigo-300 hover:underline">
                    github.com/kshitij7320
                  </a>
                  <span>•</span>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-indigo-300 hover:underline">
                    linkedin.com/in/kshitij-himanshu
                  </a>
                </div>
              </div>

              {/* Quantified Summary */}
              <div className="space-y-2">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Executive Summary
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {PERSONAL_INFO.summary}
                </p>
              </div>

              {/* Core Competencies */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Technical Stack Matrix
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-indigo-400 font-bold block mb-1">Frontend & Real-Time:</span>
                    <span className="text-zinc-300">React.js, Next.js, TypeScript, Tailwind CSS, WebRTC, MediaPipe, Redux Toolkit</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-emerald-400 font-bold block mb-1">Backend & Systems:</span>
                    <span className="text-zinc-300">Node.js, Express.js, REST APIs, Microservices, Python, Django</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-cyan-400 font-bold block mb-1">Data & In-Memory:</span>
                    <span className="text-zinc-300">Redis (Caching/Blacklisting), MongoDB (Mongoose Compound Indexing), ImageKit</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5">
                    <span className="text-amber-400 font-bold block mb-1">DevOps & Problem Solving:</span>
                    <span className="text-zinc-300">Docker, AWS (S3/EC2), Git/GitHub, 500+ DSA (LeetCode/CodeChef)</span>
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Professional Experience
                </h3>
                {EXPERIENCE_ITEMS.map((exp) => (
                  <div key={exp.id} className="space-y-1.5 border-l-2 border-indigo-500/40 pl-3">
                    <div className="flex items-center justify-between">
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

              {/* Education */}
              <div className="space-y-2 border-t border-white/10 pt-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 font-semibold">
                  Education & Accreditations
                </h3>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-white block">GL Bajaj Institute of Technology and Management</span>
                    <span className="text-zinc-400">B.Tech in Electronics & Communication Engineering</span>
                  </div>
                  <span className="text-zinc-400 font-mono">Jul 2025</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
