'use client';

import { forwardRef } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'chrome';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-bold uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-950 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary:
        'bg-accent-600 text-white hover:bg-accent-500 focus:ring-accent-500 shadow-glow-red hover:shadow-lg',
      secondary:
        'bg-chrome-400 text-primary-950 hover:bg-white focus:ring-chrome-400',
      outline:
        'border-2 border-chrome-400 text-chrome-400 hover:bg-chrome-400 hover:text-primary-950 focus:ring-chrome-400',
      ghost:
        'text-chrome-400 hover:text-white hover:bg-white/10 focus:ring-chrome-500',
      danger:
        'bg-red-600 text-white hover:bg-red-500 focus:ring-red-500 shadow-lg hover:shadow-xl',
      chrome:
        'bg-gradient-to-r from-chrome-400 via-chrome-300 to-chrome-400 text-primary-950 hover:from-white hover:via-chrome-200 hover:to-white focus:ring-chrome-400 shadow-chrome',
    };

    const sizes = {
      sm: 'px-4 py-2 text-xs gap-2 rounded-lg',
      md: 'px-6 py-3 text-sm gap-2 rounded-lg',
      lg: 'px-8 py-4 text-sm gap-3 rounded-xl',
      xl: 'px-10 py-5 text-base gap-3 rounded-xl',
    };

    return (
      <button
        ref={ref}
        className={clsx(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Loading...
          </>
        ) : (
          <>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };
