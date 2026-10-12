import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  colSpan?: string;
  rowSpan?: string;
  id?: string;
  ariaLabel?: string;
  glowColor?: string;
  gradientOverlay?: boolean;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  children,
  className = '',
  colSpan = 'col-span-1',
  rowSpan = 'row-span-1',
  id,
  ariaLabel,
  glowColor = 'rgba(99, 102, 241, 0.15)',
  gradientOverlay = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.section
      id={id}
      ref={cardRef}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group rounded-2xl bg-zinc-900/60 backdrop-blur-md border border-white/10 
        hover:border-indigo-500/35 transition-colors duration-300 overflow-hidden flex flex-col
        ${colSpan} ${rowSpan} ${className}`}
      style={{
        boxShadow: isHovered
          ? `0 0 30px -8px ${glowColor}, 0 20px 25px -5px rgba(0, 0, 0, 0.5)`
          : '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
      }}
    >
      {/* Dynamic Cursor Spotlight Radial Glow */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${glowColor}, transparent 75%)`,
        }}
      />

      {/* Top subtle rim highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* Subtle corner flare */}
      {gradientOverlay && (
        <div className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/5 rounded-full blur-2xl" />
      )}

      {/* Card Content Container */}
      <div className="relative z-10 p-5 md:p-6 flex flex-col h-full w-full">
        {children}
      </div>
    </motion.section>
  );
};
