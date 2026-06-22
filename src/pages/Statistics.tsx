import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import { FileSpreadsheet, FileText, TrendingUp, Euro, ShoppingCart, Receipt, Percent, CalendarRange } from 'lucide-react';
import {
  MONTHLY_REVENUE, TOP_CATEGORIES, TOP_BRANDS, SHIPPING_DIST, PAYMENT_DIST, REGION_SALES, FUNNEL,
} from '../data/charts';
import { Modal } from '../components/ui/Modal';
import { formatEUR, formatNumber, formatDate, cn } from '../lib/utils';
import { useToast } from '../context/ToastContext';

type StatPeriod = 'today' | '7' | '30' | 'year' | 'custom';

const PERIODS: { k: StatPeriod; l: string }[] = [
  { k: 'today', l: 'Dnes' },
  { k: '7', l: '7 dní' },
  { k: '30', l: '30 dní' },
  { k: 'year', l: 'Tento rok' },
  { k: 'custom', l: 'Vlastné' },
];

// Súhrnné hodnoty pre jednotlivé obdobia.
const STAT_DATA: Record<StatPeriod, { revenue: number; orders: number; aov: number; conv: string }> = {
  today: { revenue: 2840, orders: 14, aov: 202.86, conv: '2,1 %' },
  '7': { revenue: 18920, orders: 112, aov: 168.93, conv: '2,3 %' },
  '30': { revenue: 39180, orders: 232, aov: 168.88, conv: '2,4 %' },
  year: { revenue: 458300, orders: 2734, aov: 167.63, conv: '2,5 %' },
  custom: { revenue: 12450, orders: 74, aov: 168.24, conv: '2,2 %' },
};

const tooltipStyle = {
  contentStyle: { background: 'rgba(22,24,29,0.95)', border: '1px solid #363841', borderRadius: 8, fontSize: 12 },
  itemStyle: { color: '#fff' },
  labelStyle: { color: '#fff' },
};

interface CustomRange { from: string; fromTime: string; to: string; toTime: string; }

export function Statistics() {
  const { push } = useToast();
  const [period, setPeriod] = useState<StatPeriod>('30');
  const [customOpen, setCustomOpen] = useState(false);
  const [range, setRange] = useState<CustomRange | null>(null);
  const [draft, setDraft] = useState<CustomRange>({ from: '', fromTime: '00:00', to: '', toTime: '23:59' });

  const data = STAT_DATA[period];
  const aov = MONTHLY_REVENUE.map((m) => ({ month: m.month, aov: m.revenue / m.orders }));

  const onPeriodClick = (k: StatPeriod) => {
    if (k === 'custom') { setCustomOpen(true); return; }
    setPeriod(k);
  };

  const applyCustom = () => {
    if (!draft.from || !draft.to) { push('Zadajte dátum od aj do', 'error'); return; }
    setRange(draft);
    setPeriod('custom');
    setCustomOpen(false);
    push(`Filter aplikovaný: ${formatDate(draft.from)} – ${formatDate(draft.to)}`);
  };

  const rangeLabel = range
    ? `${formatDate(range.from)} ${range.fromTime} – ${formatDate(range.to)} ${range.toTime}`
    : 'neurčené';

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Štatistiky & reporty</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">
            Detailný prehľad výkonu eshopu, predaja a konverzií.
            {period === 'custom' && <span className="text-brand-500"> · Obdobie: {rangeLabel}</span>}
          </p>
        </div>
        <div className="flex gap-2">
          <div className="flex border border-ink-200 dark:border-ink-700 rounded-lg overflow-hidden">
            {PERIODS.map((p) => (
              <button
                key={p.k}
                onClick={() => onPeriodClick(p.k)}
                className={cn('px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1', period === p.k ? 'bg-brand-600 text-white' : 'text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800')}
              >
                {p.k === 'custom' && <CalendarRange className="h-3 w-3" />}
                {p.l}
              </button>
            ))}
          </div>
          <button onClick={() => push('CSV report pripravený – demo')} className="btn-secondary text-sm"><FileSpreadsheet className="h-4 w-4" /> CSV</button>
          <button onClick={() => push('PDF report pripravený – demo')} className="btn-secondary text-sm"><FileText className="h-4 w-4" /> PDF</button>
        </div>
      </div>

      {/* Súhrn za zvolené obdobie */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><Euro className="h-4 w-4 text-brand-500" /> Tržby</div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatEUR(data.revenue)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><ShoppingCart className="h-4 w-4 text-sky-500" /> Objednávky</div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatNumber(data.orders)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><Receipt className="h-4 w-4 text-violet-500" /> Priem. hodnota obj.</div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatEUR(data.aov)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><Percent className="h-4 w-4 text-emerald-500" /> Konverzný pomer</div>
          <p className="text-xl font-bold text-emerald-500">{data.conv}</p>
        </div>
      </div>

      {/* Revenue + AOV */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-semibold text-ink-900 dark:text-white">Tržby v čase</h3>
              <p className="text-xs text-ink-500 dark:text-ink-300">Porovnanie aktuálneho a predchádzajúceho obdobia</p>
            </div>
            <span className="text-xs text-emerald-500 font-medium inline-flex items-center gap-1"><TrendingUp className="h-3 w-3" /> +18 % medziročne</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_REVENUE}>
                <defs>
                  <linearGradient id="rev2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ed1313" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#ed1313" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#363841" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="month" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k €`} />
                <Tooltip {...tooltipStyle} formatter={(v) => [formatEUR(Number(v)), 'Tržby'] as [string, string]} />
                <Area type="monotone" dataKey="revenue" stroke="#ed1313" strokeWidth={2.5} fill="url(#rev2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 dark:text-white mb-1">Priemerná hodnota objednávky</h3>
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-3">Vývoj AOV za 12 mesiacov</p>
          <p className="text-2xl font-bold text-ink-900 dark:text-white">{formatEUR(168.88)}</p>
          <div className="h-48 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={aov}>
                <CartesianGrid strokeDasharray="3 3" stroke="#363841" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="month" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${Math.round(v)} €`} />
                <Tooltip {...tooltipStyle} formatter={(v) => [formatEUR(Number(v)), 'AOV'] as [string, string]} />
                <Line type="monotone" dataKey="aov" stroke="#0ea5e9" strokeWidth={2.5} dot={{ r: 3, fill: '#0ea5e9' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Categories + Brands */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 dark:text-white mb-3">Predaj podľa kategórií</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TOP_CATEGORIES} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#363841" strokeOpacity={0.15} horizontal={false} />
                <XAxis type="number" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} width={130} />
                <Tooltip {...tooltipStyle} cursor={{ fill: '#ed131310' }} />
                <Bar dataKey="sales" fill="#ed1313" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 dark:text-white mb-3">Predaj podľa značiek</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TOP_BRANDS} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#363841" strokeOpacity={0.15} horizontal={false} />
                <XAxis type="number" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <YAxis type="category" dataKey="name" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} width={100} />
                <Tooltip {...tooltipStyle} formatter={(v) => [formatEUR(Number(v)), 'Tržby'] as [string, string]} cursor={{ fill: '#0a3d8f15' }} />
                <Bar dataKey="sales" fill="#0a3d8f" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Shipping + Payment + Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 dark:text-white mb-3">Predaj podľa dopravy</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={SHIPPING_DIST} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {SHIPPING_DIST.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {SHIPPING_DIST.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-ink-700 dark:text-ink-200">
                  <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />{d.name}
                </span>
                <span className="font-semibold text-ink-900 dark:text-white">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 dark:text-white mb-3">Predaj podľa platby</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={PAYMENT_DIST} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {PAYMENT_DIST.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {PAYMENT_DIST.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-ink-700 dark:text-ink-200">
                  <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />{d.name}
                </span>
                <span className="font-semibold text-ink-900 dark:text-white">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-ink-900 dark:text-white mb-3">Konverzný lievik</h3>
          <div className="space-y-2">
            {FUNNEL.map((f, i) => {
              const w = (f.value / FUNNEL[0].value) * 100;
              const conv = i > 0 ? ((f.value / FUNNEL[i - 1].value) * 100).toFixed(1) : null;
              return (
                <div key={f.stage}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-ink-700 dark:text-ink-200">{f.stage}</span>
                    <span className="text-ink-500 dark:text-ink-300">
                      {formatNumber(f.value)} {conv && <span className="text-emerald-500 ml-1">({conv}%)</span>}
                    </span>
                  </div>
                  <div className="h-6 bg-ink-100 dark:bg-ink-800 rounded">
                    <div className="h-full bg-gradient-to-r from-brand-600 to-brand-500 rounded transition-all" style={{ width: `${w}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Regions */}
      <div className="card p-5">
        <h3 className="font-semibold text-ink-900 dark:text-white mb-3">Predaj podľa regiónov</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {REGION_SALES.map((r) => (
            <div key={r.region} className="flex items-center justify-between p-2.5 rounded-lg bg-ink-50 dark:bg-ink-800/50 border border-ink-100 dark:border-ink-700/50">
              <div>
                <p className="font-medium text-ink-900 dark:text-white text-sm">{r.region}</p>
                <p className="text-xs text-ink-500 dark:text-ink-300">{r.share} % podiel</p>
              </div>
              <p className="font-bold text-ink-900 dark:text-white">{formatEUR(r.sales)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom range modal */}
      <Modal
        open={customOpen}
        onClose={() => setCustomOpen(false)}
        title="Vlastné obdobie"
        description="Vyfiltrujte štatistiky podľa presného dátumu a času od – do."
        size="md"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setCustomOpen(false)}>Zrušiť</button>
            <button className="btn-primary" onClick={applyCustom}>
              <CalendarRange className="h-4 w-4" /> Aplikovať filter
            </button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Dátum od</label>
            <input className="input" type="date" value={draft.from} onChange={(e) => setDraft((d) => ({ ...d, from: e.target.value }))} />
          </div>
          <div>
            <label className="label">Čas od</label>
            <input className="input" type="time" value={draft.fromTime} onChange={(e) => setDraft((d) => ({ ...d, fromTime: e.target.value }))} />
          </div>
          <div>
            <label className="label">Dátum do</label>
            <input className="input" type="date" value={draft.to} onChange={(e) => setDraft((d) => ({ ...d, to: e.target.value }))} />
          </div>
          <div>
            <label className="label">Čas do</label>
            <input className="input" type="time" value={draft.toTime} onChange={(e) => setDraft((d) => ({ ...d, toTime: e.target.value }))} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-ink-500 dark:text-ink-300 self-center">Rýchly výber:</span>
          {[
            { l: 'Včera', from: '2026-06-21', to: '2026-06-21' },
            { l: 'Tento týždeň', from: '2026-06-15', to: '2026-06-21' },
            { l: 'Tento mesiac', from: '2026-06-01', to: '2026-06-30' },
            { l: 'Minulý mesiac', from: '2026-05-01', to: '2026-05-31' },
          ].map((q) => (
            <button
              key={q.l}
              onClick={() => setDraft({ from: q.from, fromTime: '00:00', to: q.to, toTime: '23:59' })}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-ink-100 dark:bg-ink-800 text-ink-700 dark:text-ink-200 hover:bg-ink-200 dark:hover:bg-ink-700"
            >
              {q.l}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}
