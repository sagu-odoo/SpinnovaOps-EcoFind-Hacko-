import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'md',
  shadow = 'md',
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8',
  };

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-lg',
    lg: 'shadow-xl',
  };

  return (
    <div
      className={clsx(
        'bg-white rounded-2xl border border-slate-200/50',
        paddingClasses[padding],
        shadowClasses[shadow],
        'hover:shadow-2xl transition-all duration-300 hover:border-slate-300/50',
        className
      )}
    >
      {children}
    </div>
  );
};