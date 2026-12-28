'use client';

import { forwardRef } from 'react';
import { clsx } from 'clsx';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: boolean;
}

const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'lg', padding = true, children, ...props }, ref) => {
    const sizes = {
      sm: 'max-w-3xl',
      md: 'max-w-5xl',
      lg: 'max-w-7xl',
      xl: 'max-w-[1400px]',
      full: 'max-w-full',
    };

    return (
      <div
        ref={ref}
        className={clsx(
          'mx-auto w-full',
          sizes[size],
          padding && 'px-4 sm:px-6 lg:px-8',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Container.displayName = 'Container';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  background?: 'transparent' | 'dark' | 'darker' | 'accent' | 'gradient' | 'spotlight' | 'white';
  spacing?: 'sm' | 'md' | 'lg' | 'xl' | 'none';
}

const Section = forwardRef<HTMLElement, SectionProps>(
  (
    { className, background = 'transparent', spacing = 'lg', children, ...props },
    ref
  ) => {
    const backgrounds = {
      transparent: 'bg-transparent',
      dark: 'bg-primary-900/50',
      darker: 'bg-primary-950',
      accent: 'bg-accent-600',
      gradient: 'bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950',
      spotlight: 'bg-primary-950 spotlight',
      white: 'bg-white',
    };

    const spacings = {
      none: '',
      sm: 'py-12 md:py-16',
      md: 'py-16 md:py-20',
      lg: 'py-20 md:py-28',
      xl: 'py-24 md:py-32',
    };

    return (
      <section
        ref={ref}
        className={clsx(
          backgrounds[background],
          spacings[spacing],
          'relative',
          className
        )}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';

// Divider component for luxury sections
interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'horizontal' | 'vertical';
  glow?: boolean;
}

const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ className, variant = 'horizontal', glow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          variant === 'horizontal'
            ? 'h-px w-full bg-gradient-to-r from-transparent via-chrome-600/50 to-transparent'
            : 'w-px h-full bg-gradient-to-b from-transparent via-chrome-600/50 to-transparent',
          glow && 'shadow-chrome',
          className
        )}
        {...props}
      />
    );
  }
);

Divider.displayName = 'Divider';

export { Container, Section, Divider };
export type { ContainerProps, SectionProps, DividerProps };
