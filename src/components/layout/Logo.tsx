import { cn } from '../../lib/utils';

export function Logo({ collapsed = false, size = 'md' }: { collapsed?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = { sm: 'text-base', md: 'text-lg', lg: 'text-2xl' }[size];
  if (collapsed) {
    return (
      <span className="font-black tracking-tight text-ink-900 dark:text-white uppercase text-lg">
        F<span className="text-brand-500">S</span>
      </span>
    );
  }
  return (
    <span className={cn('font-black tracking-tight text-ink-900 dark:text-white uppercase', sizeClass)}>
      Fight<span className="text-brand-500">shop</span>
    </span>
  );
}
