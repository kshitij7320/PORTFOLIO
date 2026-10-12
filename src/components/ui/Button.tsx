import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'emerald';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      icon,
      iconRight,
      isLoading,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5 min-h-[36px]',
      md: 'px-4 py-2.5 text-sm rounded-xl gap-2 min-h-[44px]',
      lg: 'px-6 py-3.5 text-base rounded-xl gap-2.5 min-h-[48px]',
    }[size];

    const variantClasses = {
      primary:
        'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium shadow-lg shadow-indigo-500/25 hover:from-indigo-500 hover:to-indigo-400 border border-indigo-400/30 active:scale-[0.98]',
      secondary:
        'bg-zinc-800/90 text-zinc-100 hover:bg-zinc-700/90 border border-white/10 hover:border-white/20 active:scale-[0.98]',
      outline:
        'bg-transparent text-zinc-300 hover:text-white border border-white/15 hover:border-indigo-500/50 hover:bg-indigo-500/10 active:scale-[0.98]',
      ghost:
        'bg-transparent text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 active:scale-[0.98]',
      emerald:
        'bg-emerald-600/90 text-white hover:bg-emerald-500 border border-emerald-400/30 shadow-lg shadow-emerald-500/20 active:scale-[0.98]',
    }[variant];

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.1 }}
        disabled={disabled || isLoading}
        className={`inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none ${sizeClasses} ${variantClasses} ${className}`}
        {...(props as any)}
      >
        {isLoading ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1.5" />
        ) : (
          icon && <span className="flex-shrink-0">{icon}</span>
        )}
        <span>{children}</span>
        {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
