import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { cn } from '../../lib/utils';

export function KpiCard({
  label,
  value,
  delta,
  spark,
  icon: Icon,
  tone = 'brand',
  onClick,
}: {
  label: string;
  value: string;
  delta?: number;
  spark?: number[];
  icon: LucideIcon;
  tone?: 'brand' | 'blue' | 'emerald' | 'amber' | 'violet';
  onClick?: () => void;
}) {
  const tones = {
    brand: { bg: 'bg-brand-600/10', text: 'text-brand-600', stroke: '#D32D2A' },
    blue: { bg: 'bg-navy-600/10', text: 'text-navy-600', stroke: '#173A6B' },
    emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-600', stroke: '#1E9E5A' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-600', stroke: '#F59E0B' },
    violet: { bg: 'bg-violet-500/10', text: 'text-violet-500', stroke: '#8b5cf6' },
  }[tone];

  const sparkId = `spark-${label.replace(/\s+/g, '-')}-${tone}`;
  const data = spark?.map((v, i) => ({ i, v })) || [];

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
      className={cn(
        'card p-4 flex flex-col',
        onClick && 'cursor-pointer transition-all duration-200 ease-fs hover:border-navy-400 hover:shadow-fs-card hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-600',
      )}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className={cn('h-7 w-7 rounded-lg flex items-center justify-center shrink-0', tones.bg, tones.text)}>
          <Icon className="h-4 w-4" />
        </div>
        <span className="text-xs font-medium text-ink-500 dark:text-ink-300 uppercase tracking-wide truncate">
          {label}
        </span>
      </div>
      <p className="text-2xl font-bold text-ink-900 dark:text-white tracking-tight leading-tight">{value}</p>
      {typeof delta === 'number' && (
        <div className={cn('inline-flex items-center gap-1 text-xs font-medium mt-1', delta >= 0 ? 'text-emerald-500' : 'text-red-500')}>
          {delta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          <span>{delta >= 0 ? '+' : ''}{delta}%</span>
          <span className="text-ink-400 dark:text-ink-500 font-normal hidden xl:inline">vs. min. mes.</span>
        </div>
      )}
      {data.length > 0 && (
        <div className="h-8 -mx-4 -mb-4 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={sparkId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={tones.stroke} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={tones.stroke} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke={tones.stroke} strokeWidth={2} fill={`url(#${sparkId})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
