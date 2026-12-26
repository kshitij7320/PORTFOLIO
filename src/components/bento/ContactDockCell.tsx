import React, { useState } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { PERSONAL_INFO } from '../../data/portfolioData';
import {
  Mail,
  Copy,
  Check,
  ShieldCheck,
  KeyRound,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { motion, AnimatePresence } from 'motion/react';

export const ContactDockCell: React.FC = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2400);
  };

  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phone.replace(
    /\D/g,
    ''
  )}?text=${encodeURIComponent(
    'Hi Kshitij, I reviewed your SDE portfolio and would like to connect regarding a software engineering role.'
  )}`;

  const interviewInviteMailto = `mailto:${
    PERSONAL_INFO.email
  }?subject=${encodeURIComponent(
    'SDE Opportunity — Kshitij Himanshu'
  )}&body=${encodeURIComponent(
    'Hi Kshitij,\n\nWe reviewed your portfolio and would like to schedule a conversation regarding a Software Development Engineer role.\n\nBest regards,'
  )}`;

  return (
    <BentoCard
      id="contact-cell"
      ariaLabel="Contact Dock and Direct Recruiter Outreach"
      colSpan="col-span-1 md:col-span-2 lg:col-span-4"
      rowSpan="lg:row-span-1"
      className="justify-between min-h-[340px]"
      glowColor="rgba(16, 185, 129, 0.2)"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400">
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
              Direct Contact
            </span>
            <h2 className="text-sm font-semibold text-white">Recruiter Fast-Track</h2>
          </div>
        </div>

        {/* Immediate Joiner Verified Pill */}
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-zinc-950 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>≤15d JOINER</span>
        </div>
      </div>

      {/* Contact Channels */}
      <div className="space-y-2 my-auto">
        {/* Email Box */}
        <div className="p-2.5 rounded-xl bg-zinc-950/90 border border-white/10 flex items-center justify-between gap-2">
          <div className="truncate">
            <span className="text-[9px] font-mono text-zinc-400 block uppercase">
              Primary Mailbox
            </span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-xs font-mono text-white hover:text-indigo-300 font-medium truncate block transition-colors"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
            className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer relative"
            title="Copy email to clipboard"
          >
            {copiedText === 'Email' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-zinc-400" />
            )}
          </button>
        </div>

        {/* Phone Box */}
        <div className="p-2.5 rounded-xl bg-zinc-950/90 border border-white/10 flex items-center justify-between gap-2">
          <div className="truncate">
            <span className="text-[9px] font-mono text-zinc-400 block uppercase">
              Direct Mobile / WhatsApp
            </span>
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}
              className="text-xs font-mono text-emerald-400 hover:text-emerald-300 font-medium truncate flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-400 inline flex-shrink-0" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
            className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer relative"
            title="Copy phone to clipboard"
          >
            {copiedText === 'Phone' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-zinc-400" />
            )}
          </button>
        </div>

        {/* Copy Feedback Toast */}
        <AnimatePresence>
          {copiedText && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-[10px] font-mono text-emerald-400 text-center flex items-center justify-center gap-1"
            >
              <Check className="w-3 h-3" />
              <span>Copied {copiedText} to clipboard!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 1-Click Instant Outreach Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/70 border border-emerald-500/30 hover:border-emerald-400/60 transition-all flex items-center justify-between text-xs font-mono text-emerald-300 hover:text-white"
          >
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              <span>WhatsApp</span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400/70" />
          </a>

          <a
            href={interviewInviteMailto}
            className="p-2 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/70 border border-indigo-500/30 hover:border-indigo-400/60 transition-all flex items-center justify-between text-xs font-mono text-indigo-300 hover:text-white"
          >
            <div className="flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
              <span>Hire / Invite</span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400/70" />
          </a>
        </div>

        {/* Social Links Row */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-zinc-950/60 hover:bg-zinc-900 border border-white/5 hover:border-white/20 transition-all flex items-center justify-between text-xs font-mono text-zinc-300 hover:text-white"
          >
            <div className="flex items-center gap-2">
              <GithubIcon className="w-4 h-4 text-zinc-400" />
              <span>GitHub ({PERSONAL_INFO.repoCount})</span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-zinc-950/60 hover:bg-zinc-900 border border-white/5 hover:border-white/20 transition-all flex items-center justify-between text-xs font-mono text-zinc-300 hover:text-white"
          >
            <div className="flex items-center gap-2">
              <LinkedinIcon className="w-4 h-4 text-indigo-400" />
              <span>LinkedIn</span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
          </a>
        </div>
      </div>

      {/* Cryptographic Hash Details */}
      <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span className="flex items-center gap-1 text-zinc-400">
          <KeyRound className="w-3 h-3 text-zinc-400" />
          <span>GPG: {PERSONAL_INFO.pgpKey}</span>
        </span>
        <span className="text-zinc-400 truncate max-w-[120px]">
          {PERSONAL_INFO.commitHash}
        </span>
      </div>
    </BentoCard>
  );
};
