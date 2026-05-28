import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="h-16 w-16 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-ink-400 dark:text-ink-500" />
      </div>
      <h3 className="text-lg font-semibold text-ink-900 dark:text-white mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-500 dark:text-ink-300 max-w-md mb-5">{description}</p>}
      {action}
    </div>
  );
}
