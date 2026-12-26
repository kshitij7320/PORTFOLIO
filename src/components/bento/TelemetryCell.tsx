import React, { useState, useEffect } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Activity, Server, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const TelemetryCell: React.FC = () => {
  const [simulatedPing, setSimulatedPing] = useState(24);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time p99 latency jitter between 21ms and 27ms
      setSimulatedPing(Math.floor(21 + Math.random() * 7));
      setPulseCount((prev) => prev + 1);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <BentoCard
      id="telemetry-cell"
      ariaLabel="System Telemetry and Production Scale Metrics"
      colSpan="col-span-1 md:col-span-1 lg:col-span-4"
      rowSpan="lg:row-span-1"
      className="justify-between min-h-[260px]"
      glowColor="rgba(99, 102, 241, 0.2)"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-400">
            <Activity className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
              Cluster Telemetry
            </span>
            <h2 className="text-sm font-semibold text-white">Production Scale</h2>
          </div>
        </div>

        {/* Live status badge */}
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-zinc-900 border border-white/10 text-[10px] font-mono text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>p99: {simulatedPing}ms</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 my-auto">
        {/* Metric 1 */}
        <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-zinc-400">Total Scale</span>
          <div className="my-1">
            <span className="text-lg md:text-xl font-bold font-mono text-white block tracking-tight">
              30K+
            </span>
            <span className="text-[10px] text-emerald-400 font-mono">Active Users</span>
          </div>
          <span className="text-[9px] text-zinc-400 border-t border-white/5 pt-1">High fidelity</span>
        </div>

        {/* Metric 2 */}
        <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-zinc-400">Redis Cache</span>
          <div className="my-1">
            <span className="text-lg md:text-xl font-bold font-mono text-indigo-400 block tracking-tight">
              40%
            </span>
            <span className="text-[10px] text-indigo-300 font-mono">Latency Cut</span>
          </div>
          <span className="text-[9px] text-zinc-400 border-t border-white/5 pt-1">In-memory KV</span>
        </div>

        {/* Metric 3 */}
        <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-zinc-400">GitHub Shipped</span>
          <div className="my-1">
            <span className="text-lg md:text-xl font-bold font-mono text-emerald-400 block tracking-tight">
              46+
            </span>
            <span className="text-[10px] text-zinc-400 font-mono">Repositories</span>
          </div>
          <span className="text-[9px] text-zinc-400 border-t border-white/5 pt-1">-12% Error Rate</span>
        </div>
      </div>

      {/* Heartbeat Graphic simulation */}
      <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-sm bg-emerald-500/70" />
          <span className="text-zinc-400">Health: HTTP 200 OK</span>
        </div>
        <span className="text-zinc-400">Tick: #{pulseCount}</span>
      </div>
    </BentoCard>
  );
};
