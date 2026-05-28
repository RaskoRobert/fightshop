import { cn } from '../../lib/utils';

export function Toggle({
  checked,
  onChange,
  label,
  size = 'md',
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  size?: 'sm' | 'md';
}) {
  const sizes = {
    sm: { container: 'w-8 h-4', dot: 'h-3 w-3 translate-x-0', dotOn: 'translate-x-4' },
    md: { container: 'w-10 h-5', dot: 'h-4 w-4 translate-x-0', dotOn: 'translate-x-5' },
  }[size];

  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          sizes.container,
          'relative rounded-full transition-colors',
          checked ? 'bg-brand-600' : 'bg-ink-300 dark:bg-ink-700',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 bg-white rounded-full shadow transition-transform',
            sizes.dot,
            checked && sizes.dotOn,
          )}
        />
      </button>
      {label && <span className="text-sm text-ink-700 dark:text-ink-200">{label}</span>}
    </label>
  );
}
