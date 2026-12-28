'use client';

import { forwardRef } from 'react';
import { clsx } from 'clsx';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline' | 'premium' | 'new';
  size?: 'sm' | 'md' | 'lg';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variants = {
      default: 'bg-chrome-800/50 text-chrome-300 border border-chrome-700/50',
      primary: 'bg-accent-600/20 text-accent-400 border border-accent-600/30',
      secondary: 'bg-chrome-400 text-primary-950',
      success: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      danger: 'bg-red-500/20 text-red-400 border border-red-500/30',
      outline: 'bg-transparent border border-chrome-500 text-chrome-400',
      premium: 'bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-400 border border-amber-500/30',
      new: 'bg-accent-600 text-white shadow-glow-red',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-[10px]',
      md: 'px-3 py-1 text-xs',
      lg: 'px-4 py-1.5 text-sm',
    };

    return (
      <span
        ref={ref}
        className={clsx(
          'inline-flex items-center font-semibold uppercase tracking-wider rounded-full',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

interface PriceBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
}

const PriceBadge = forwardRef<HTMLDivElement, PriceBadgeProps>(
  ({ className, price, originalPrice, size = 'md', ...props }, ref) => {
    const formatPrice = (value: number) => {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    };

    const sizes = {
      sm: 'text-xl',
      md: 'text-2xl',
      lg: 'text-4xl',
    };

    return (
      <div ref={ref} className={clsx('flex items-baseline gap-3', className)} {...props}>
        <span className={clsx('font-bold text-white', sizes[size])}>
          {formatPrice(price)}
        </span>
        {originalPrice && originalPrice > price && (
          <span className="text-chrome-500 line-through text-sm">
            {formatPrice(originalPrice)}
          </span>
        )}
      </div>
    );
  }
);

PriceBadge.displayName = 'PriceBadge';

interface ConditionBadgeProps {
  condition: 'New' | 'Certified Pre-Owned' | 'Pre-Owned';
  className?: string;
}

const ConditionBadge = ({ condition, className }: ConditionBadgeProps) => {
  const variants: Record<string, 'success' | 'premium' | 'default'> = {
    'New': 'success',
    'Certified Pre-Owned': 'premium',
    'Pre-Owned': 'default',
  };

  return (
    <Badge variant={variants[condition]} className={className}>
      {condition}
    </Badge>
  );
};

// Stats badge for vehicle specs
interface StatBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string | number;
  label: string;
  icon?: React.ReactNode;
}

const StatBadge = forwardRef<HTMLDivElement, StatBadgeProps>(
  ({ className, value, label, icon, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'flex items-center gap-3 px-4 py-3 bg-primary-900/50 border border-chrome-800/30 rounded-xl',
          className
        )}
        {...props}
      >
        {icon && <span className="text-accent-500">{icon}</span>}
        <div>
          <p className="text-white font-bold">{value}</p>
          <p className="text-chrome-500 text-xs uppercase tracking-wider">{label}</p>
        </div>
      </div>
    );
  }
);

StatBadge.displayName = 'StatBadge';

export { Badge, PriceBadge, ConditionBadge, StatBadge };
export type { BadgeProps, PriceBadgeProps, StatBadgeProps };
