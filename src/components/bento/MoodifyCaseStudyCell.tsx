import React, { useState } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { MOODIFY_PROJECT } from '../../data/portfolioData';
import {
  Sparkles,
  ExternalLink,
  Zap,
  Activity,
  Music2,
  Video,
  Radio,
  Sliders,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { motion, AnimatePresence } from 'motion/react';

interface EmotionState {
  id: string;
  name: string;
  valence: number;
  arousal: number;
  bpm: number;
  track: string;
  artist: string;
  genre: string;
  color: string;
  bars: number[];
}

const EMOTION_PRESETS: EmotionState[] = [
  {
    id: 'flow',
    name: 'Deep Flow / Focus',
    valence: 0.72,
    arousal: 0.45,
    bpm: 118,
    track: 'Subsurface Resonator',
    artist: 'Neural Ambient Labs',
    genre: 'Minimal Techno / Drone',
    color: '#6366f1',
    bars: [42, 65, 80, 55, 70, 90, 85, 60, 75, 50, 68, 88],
  },
  {
    id: 'euphoric',
    name: 'Euphoric / High Energy',
    valence: 0.94,
    arousal: 0.88,
    bpm: 132,
    track: 'Cybernetic Horizon',
    artist: 'Vector Synthesis',
    genre: 'Melodic Synthwave',
    color: '#10b981',
    bars: [85, 95, 78, 92, 100, 88, 94, 76, 89, 98, 82, 91],
  },
  {
    id: 'calm',
    name: 'Calm / Recovery',
    valence: 0.65,
    arousal: 0.22,
    bpm: 84,
    track: 'Rain on Copper Sheets',
    artist: 'Analog Reverie',
    genre: 'Binaural Lo-Fi',
    color: '#38bdf8',
    bars: [25, 35, 45, 30, 40, 50, 42, 38, 48, 35, 29, 36],
  },
];

export const MoodifyCaseStudyCell: React.FC = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionState>(EMOTION_PRESETS[0]);
  const [activeTab, setActiveTab] = useState<'demo' | 'architecture'>('demo');

  return (
    <BentoCard
      id="moodify-cell"
      ariaLabel="Moodify Case Study - Real-time AI Audio Engine"
      colSpan="col-span-1 md:col-span-2 lg:col-span-7"
      rowSpan="lg:row-span-2"
      className="justify-between min-h-[540px] md:min-h-[580px]"
      glowColor="rgba(99, 102, 241, 0.25)"
    >
      {/* Header: Project Badge, Title & Direct Links */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              <span>{MOODIFY_PROJECT.badge}</span>
            </span>
            <span className="text-[11px] font-mono text-zinc-400">15 FPS WebRTC Engine</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            {MOODIFY_PROJECT.title}
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 mt-1">
            {MOODIFY_PROJECT.tagline}
          </p>
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-2">
          <a
            href={MOODIFY_PROJECT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/10 text-xs text-zinc-200 font-mono transition-all"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Source</span>
          </a>
          <a
            href={MOODIFY_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-xs text-white font-medium border border-indigo-400/30 transition-all shadow-md shadow-indigo-500/20"
            aria-label="Live Demo"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-4">
        <div className="flex gap-2 text-xs font-mono">
          <button
            onClick={() => setActiveTab('demo')}
            className={`px-3 py-1 rounded-lg transition-colors ${
              activeTab === 'demo'
                ? 'bg-zinc-800 text-white border border-white/10 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Interactive Inference Simulator
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-1 rounded-lg transition-colors ${
              activeTab === 'architecture'
                ? 'bg-zinc-800 text-white border border-white/10 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Engineering Context
          </button>
        </div>

        <span className="text-[11px] font-mono text-emerald-400 hidden sm:inline-flex items-center gap-1">
          <Zap className="w-3 h-3" />
          <span>-25% Latency</span>
        </span>
      </div>

      {/* Content depending on Active Tab */}
      {activeTab === 'demo' ? (
        <div className="space-y-4 my-auto">
          {/* Emotion preset triggers */}
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
              <span>Select Emotion State:</span>
              <span className="text-zinc-400 text-[11px]">MediaPipe 468 Landmark Mapping</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {EMOTION_PRESETS.map((preset) => {
                const isSelected = selectedEmotion.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => setSelectedEmotion(preset)}
                    className={`p-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-zinc-800/90 border-indigo-500/50 shadow-md shadow-indigo-500/10'
                        : 'bg-zinc-950/60 border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-200 block truncate">
                        {preset.name.split('/')[0]}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 mt-0.5 block">
                      {preset.bpm} BPM • V: {preset.valence}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Real-time Telemetry & Audio Stream Preview Card */}
          <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-indigo-950/80 border border-indigo-500/30 text-indigo-400">
                  <Music2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">
                    {selectedEmotion.track}
                  </span>
                  <span className="text-[11px] text-zinc-400 font-mono">
                    {selectedEmotion.artist} • {selectedEmotion.genre}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-mono text-emerald-400 block font-semibold">
                  CACHE_HIT: 0.8ms
                </span>
                <span className="text-[10px] font-mono text-zinc-400">Redis Key: mood:{selectedEmotion.id}</span>
              </div>
            </div>

            {/* Simulated Audio Spectrum Visualizer Bars */}
            <div className="flex items-end gap-1.5 h-12 pt-2 px-1 border-t border-white/5">
              {selectedEmotion.bars.map((height, i) => (
                <motion.div
                  key={`${selectedEmotion.id}-${i}`}
                  initial={{ height: 10 }}
                  animate={{
                    height: [`${height * 0.4}%`, `${height}%`, `${height * 0.6}%`],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.9 + (i % 4) * 0.2,
                    ease: 'easeInOut',
                  }}
                  className="flex-1 rounded-t-sm"
                  style={{
                    backgroundColor: selectedEmotion.color,
                    opacity: 0.75 + (i % 3) * 0.1,
                  }}
                />
              ))}
            </div>

            {/* Vector telemetry stream metrics */}
            <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-mono">
              <div className="bg-zinc-900/80 px-2 py-1 rounded border border-white/5 text-center">
                <span className="text-zinc-400 block text-[10px]">Valence Vector</span>
                <span className="text-indigo-300 font-bold">{selectedEmotion.valence}</span>
              </div>
              <div className="bg-zinc-900/80 px-2 py-1 rounded border border-white/5 text-center">
                <span className="text-zinc-400 block text-[10px]">Arousal Index</span>
                <span className="text-indigo-300 font-bold">{selectedEmotion.arousal}</span>
              </div>
              <div className="bg-zinc-900/80 px-2 py-1 rounded border border-white/5 text-center">
                <span className="text-zinc-400 block text-[10px]">E2E Delivery</span>
                <span className="text-emerald-400 font-bold">142ms</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Architecture Context View */
        <div className="space-y-3 my-auto text-xs text-zinc-300">
          <div className="p-3 rounded-xl bg-zinc-950/70 border border-white/5 space-y-1">
            <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider block font-semibold">
              The Engineering Bottleneck:
            </span>
            <p className="text-zinc-400 leading-relaxed">
              {MOODIFY_PROJECT.problem}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-zinc-950/70 border border-white/5 space-y-1">
            <span className="text-[11px] font-mono text-indigo-400 uppercase tracking-wider block font-semibold">
              The Architectural Solution:
            </span>
            <p className="text-zinc-400 leading-relaxed">
              {MOODIFY_PROJECT.solution}
            </p>
          </div>
        </div>
      )}

      {/* Quantified Results Strip */}
      <div className="pt-3 mt-4 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {MOODIFY_PROJECT.metrics.map((m) => (
          <div key={m.label} className="p-2 rounded-lg bg-zinc-950/50 border border-white/5 text-center">
            <span className="text-sm font-bold font-mono text-white block">{m.value}</span>
            <span className="text-[10px] text-zinc-400 block truncate">{m.label}</span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
};
