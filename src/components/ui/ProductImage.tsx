import { cn } from '../../lib/utils';

export function ProductImage({
  color,
  emoji,
  size = 'md',
  className,
}: {
  color: string;
  emoji: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) {
  const sizes = {
    sm: 'h-9 w-9 text-base rounded-fs-sm',
    md: 'h-12 w-12 text-xl rounded-fs',
    lg: 'h-20 w-20 text-3xl rounded-fs-lg',
    xl: 'h-32 w-32 text-5xl rounded-fs-lg',
  };
  return (
    <div
      className={cn('flex items-center justify-center shrink-0 ring-1 ring-black/10 dark:ring-white/5', sizes[size], className)}
      style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
    >
      <span className="drop-shadow-sm">{emoji}</span>
    </div>
  );
}
