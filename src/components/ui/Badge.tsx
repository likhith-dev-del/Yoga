import type { ReactNode } from 'react';

type BadgeVariant = 'warm' | 'canvas' | 'sage' | 'clay' | 'on-dark';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  warm: 'bg-surface-warm text-ink-muted border border-border-subtle/70',
  canvas: 'bg-canvas text-ink-primary border border-border-subtle/60',
  sage: 'bg-accent-sage-soft text-accent-sage border border-accent-sage/20',
  clay: 'bg-accent-clay-soft text-accent-clay border border-accent-clay/20',
  'on-dark': 'bg-ink-primary/45 text-ink-on-dark border border-ink-on-dark/30',
};

export function Badge({ children, variant = 'warm', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-xs px-md py-xs rounded-full font-label text-label-sm ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
