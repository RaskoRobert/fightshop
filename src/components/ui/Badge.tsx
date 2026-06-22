import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Tone = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'brand' | 'navy' | 'neutral' | 'purple';

const TONES: Record<Tone, string> = {
  default: 'bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200',
  neutral: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400',
  danger: 'bg-brand-100 text-brand-700 dark:bg-brand-600/15 dark:text-brand-400',
  info: 'bg-navy-100 text-navy-700 dark:bg-navy-600/15 dark:text-navy-300',
  navy: 'bg-navy-100 text-navy-700 dark:bg-navy-600/15 dark:text-navy-300',
  brand: 'bg-brand-100 text-brand-700 dark:bg-brand-600/15 dark:text-brand-400',
  purple: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400',
};

export function Badge({ children, tone = 'default', className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return <span className={cn('badge', TONES[tone], className)}>{children}</span>;
}
