import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'indigo' | 'emerald' | 'amber' | 'cyan' | 'outline' | 'mono';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  icon,
  className = '',
}) => {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs md:text-sm';

  const variantClasses = {
    default: 'bg-zinc-800/80 text-zinc-300 border-white/10 hover:bg-zinc-800',
    indigo: 'bg-indigo-950/60 text-indigo-300 border-indigo-500/30 hover:border-indigo-500/60',
    emerald: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30 hover:border-emerald-500/60',
    amber: 'bg-amber-950/60 text-amber-300 border-amber-500/30 hover:border-amber-500/60',
    cyan: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/30 hover:border-cyan-500/60',
    outline: 'bg-transparent text-zinc-400 border-white/10 hover:text-zinc-200',
    mono: 'bg-zinc-900/90 text-zinc-300 border-white/10 font-mono tracking-tight',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border transition-all duration-200 select-none ${sizeClasses} ${variantClasses} ${className}`}
    >
      {icon && <span className="flex-shrink-0 text-[1em]">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
