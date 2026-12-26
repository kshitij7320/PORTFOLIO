import React, { useState, useRef, useEffect } from 'react';
import { BentoCard } from '../ui/BentoCard';
import { Badge } from '../ui/Badge';
import { ARCHITECTURE_BLUEPRINTS } from '../../data/portfolioData';
import { ArchitectureBlueprint, ArchitectureNode } from '../../types';
import {
  Workflow,
  Radio,
  ShieldCheck,
  Zap,
  Server,
  Database,
  Play,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ArchitectureViewerCell: React.FC = () => {
  const [activeBlueprintId, setActiveBlueprintId] = useState<string>(
    ARCHITECTURE_BLUEPRINTS[0].id
  );
  const currentBlueprint: ArchitectureBlueprint =
    ARCHITECTURE_BLUEPRINTS.find((b) => b.id === activeBlueprintId) ||
    ARCHITECTURE_BLUEPRINTS[0];

  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(
    currentBlueprint.nodes[0]
  );
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState<number>(-1);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleSelectBlueprint = (blueprint: ArchitectureBlueprint) => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsSimulating(false);
    setSimStep(-1);
    setActiveBlueprintId(blueprint.id);
    setSelectedNode(blueprint.nodes[0]);
  };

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
    const nodes = currentBlueprint.nodes;
    setIsSimulating(true);
    setSimStep(0);
    setSelectedNode(nodes[0]);

    intervalRef.current = window.setInterval(() => {
      setSimStep((prev) => {
        const next = prev + 1;
        if (next >= nodes.length) {
          if (intervalRef.current) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          window.setTimeout(() => {
            setIsSimulating(false);
            setSimStep(-1);
          }, 700);
          return prev;
        }
        setSelectedNode(nodes[next]);
        return next;
      });
    }, 520);
  };

  return (
    <BentoCard
      id="architecture-cell"
      ariaLabel="Interactive Multi-System Distributed Architecture Viewer"
      colSpan="col-span-1 md:col-span-2 lg:col-span-5"
      rowSpan="lg:row-span-2"
      className="justify-between min-h-[540px] md:min-h-[580px]"
      glowColor="rgba(99, 102, 241, 0.25)"
    >
      {/* Header */}
      <div className="space-y-3 mb-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-400">
              <Workflow className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                System Blueprints
              </span>
              <h2 className="text-sm font-semibold text-white">
                {currentBlueprint.systemName}
              </h2>
            </div>
          </div>

          {/* Simulate Request Button */}
          <button
            type="button"
            onClick={handleSimulate}
            disabled={isSimulating}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-indigo-600/30 border border-white/10 hover:border-indigo-500/40 text-xs font-mono text-zinc-200 transition-all cursor-pointer disabled:opacity-50 flex-shrink-0"
            title="Trace live packet across nodes"
          >
            <Play
              className={`w-3 h-3 text-indigo-400 ${
                isSimulating ? 'animate-spin' : ''
              }`}
            />
            <span>
              {isSimulating ? `Hop ${simStep + 1}/${currentBlueprint.nodes.length}` : 'Trace Path'}
            </span>
          </button>
        </div>

        {/* 3-System Blueprint Switcher Bar */}
        <div
          role="group"
          aria-label="Select production system architecture"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {ARCHITECTURE_BLUEPRINTS.map((bp) => {
            const isActive = bp.id === currentBlueprint.id;
            return (
              <button
                key={bp.id}
                type="button"
                aria-pressed={isActive}
                onClick={(e) => {
                  handleSelectBlueprint(bp);
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }}
                className={`relative flex-none px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-indigo-600/25 text-white border-indigo-500/50 after:content-[""] after:absolute after:inset-x-2 after:bottom-0 after:border-b-2 after:border-indigo-400'
                    : 'bg-zinc-950/70 text-zinc-400 border-white/8 hover:text-zinc-200 hover:border-white/20'
                }`}
              >
                {bp.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Node Flowchart Strip */}
      <div className="space-y-2 my-auto">
        <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between mb-1">
          <span>Inspect node trade-offs:</span>
          <span className="text-emerald-400">{currentBlueprint.slaLabel}</span>
        </div>

        <div className="space-y-2">
          {currentBlueprint.nodes.map((node, index) => {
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

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`p-1.5 rounded-lg border transition-colors flex-shrink-0 ${
                        isSelected
                          ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300'
                          : 'bg-zinc-900 border-white/5 text-zinc-400 group-hover/node:text-zinc-200'
                      }`}
                    >
                      {getNodeIcon(node.type)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-zinc-200 truncate block">
                          {node.title}
                        </span>
                        {index < currentBlueprint.nodes.length - 1 && (
                          <ArrowRight className="w-2.5 h-2.5 text-zinc-600 hidden sm:inline flex-shrink-0" />
                        )}
                      </div>
                      <span className="text-[10px] text-zinc-400 font-mono truncate block">
                        {node.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="text-right font-mono flex-shrink-0">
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
