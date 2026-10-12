import React, { useState } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { ARCHITECTURE_NODES } from '../../data/portfolioData';
import { ArchitectureNode } from '../../types';
import {
  Workflow,
  Radio,
  ShieldCheck,
  Zap,
  Server,
  Database,
  Play,
  ArrowRight,
  Info,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ArchitectureViewerCell: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[2]); // Redis default
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState<number>(-1);

  const getNodeIcon = (type: ArchitectureNode['type']) => {
    switch (type) {
      case 'client':
        return <Radio className="w-3.5 h-3.5" />;
      case 'gateway':
        return <ShieldCheck className="w-3.5 h-3.5" />;
      case 'cache':
        return <Zap className="w-3.5 h-3.5" />;
      case 'service':
        return <Server className="w-3.5 h-3.5" />;
      case 'storage':
        return <Database className="w-3.5 h-3.5" />;
    }
  };

  const handleSimulate = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(0);

    const stepInterval = setInterval(() => {
      setSimStep((prev) => {
        if (prev >= ARCHITECTURE_NODES.length - 1) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setIsSimulating(false);
            setSimStep(-1);
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
  };

  return (
    <BentoCard
      id="architecture-cell"
      ariaLabel="Interactive Distributed System Architecture Viewer"
      colSpan="col-span-1 md:col-span-2 lg:col-span-5"
      rowSpan="lg:row-span-2"
      className="justify-between min-h-[540px] md:min-h-[580px]"
      glowColor="rgba(99, 102, 241, 0.25)"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-400">
            <Workflow className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
              Distributed Data Path
            </span>
            <h2 className="text-sm font-semibold text-white">System Architecture</h2>
          </div>
        </div>

        {/* Simulate Request Button */}
        <button
          onClick={handleSimulate}
          disabled={isSimulating}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-indigo-600/30 border border-white/10 hover:border-indigo-500/40 text-xs font-mono text-zinc-200 transition-all cursor-pointer disabled:opacity-50"
          title="Send test packet through pipeline"
        >
          <Play className={`w-3 h-3 text-indigo-400 ${isSimulating ? 'animate-spin' : ''}`} />
          <span>{isSimulating ? `Packet @ Node ${simStep + 1}` : 'Trace Path'}</span>
        </button>
      </div>

      {/* Interactive Node Flowchart Strip */}
      <div className="space-y-2 my-auto">
        <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between mb-1">
          <span>Click any node to inspect trade-offs:</span>
          <span className="text-emerald-400">P99 End-to-End: ~32ms</span>
        </div>

        <div className="space-y-2">
          {ARCHITECTURE_NODES.map((node, index) => {
            const isSelected = selectedNode.id === node.id;
            const isPacketHere = simStep === index;

            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`relative group/node p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-800/90 border-indigo-500/60 shadow-lg shadow-indigo-500/10'
                    : 'bg-zinc-950/60 border-white/5 hover:border-white/20 hover:bg-zinc-900/50'
                }`}
              >
                {/* Active packet indicator */}
                {isPacketHere && (
                  <motion.div
                    layoutId="activePacketGlow"
                    className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 opacity-60 blur-xs"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isSelected
                          ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300'
                          : 'bg-zinc-900 border-white/5 text-zinc-400 group-hover/node:text-zinc-200'
                      }`}
                    >
                      {getNodeIcon(node.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-zinc-200 block">
                          {node.title}
                        </span>
                        {index < ARCHITECTURE_NODES.length - 1 && (
                          <ArrowRight className="w-2.5 h-2.5 text-zinc-600 hidden sm:inline" />
                        )}
                      </div>
                      <span className="text-[10px] text-zinc-400 font-mono block">
                        {node.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-xs font-bold text-indigo-400 block">
                      {node.latency}
                    </span>
                    <span className="text-[9px] text-zinc-400">
                      {node.specs.throughput || node.specs.hitRate || 'Sub-routine'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Node Inspector Box */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-3 p-3.5 rounded-xl bg-zinc-950/90 border border-white/10 space-y-2 text-xs"
        >
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">{selectedNode.title}</span>
              <Badge variant="indigo" size="sm" className="font-mono text-[10px]">
                {selectedNode.latency}
              </Badge>
            </div>
            <span className="text-[10px] font-mono text-zinc-400 uppercase">
              {selectedNode.type} layer
            </span>
          </div>

          <div className="space-y-1.5">
            <div>
              <span className="text-[10px] font-mono uppercase text-indigo-400 font-semibold block">
                Engineering Trade-Off:
              </span>
              <p className="text-[11px] text-zinc-300 leading-relaxed font-mono">
                {selectedNode.specs.tradeoff}
              </p>
            </div>

            <p className="text-[11px] text-zinc-400 leading-relaxed">
              {selectedNode.specs.description}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </BentoCard>
  );
};
