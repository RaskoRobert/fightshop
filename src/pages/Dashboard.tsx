import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Euro, ShoppingCart, Receipt, Package, UserPlus, Percent, ArrowRight, AlertTriangle } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import { KpiCard } from '../components/ui/KpiCard';
import { Badge } from '../components/ui/Badge';
import { ProductImage } from '../components/ui/ProductImage';
import { MONTHLY_REVENUE, ORDER_STATUS_DIST, TOP_CATEGORIES } from '../data/charts';
import { ORDERS } from '../data/orders';
import { PRODUCTS, getStockStatus } from '../data/products';
import { formatEUR, formatDate, formatNumber, cn } from '../lib/utils';

const orderStatusTone: Record<string, 'info' | 'warning' | 'purple' | 'success' | 'danger' | 'default'> = {
  'Nová': 'info', 'Spracováva sa': 'warning', 'Pripravená': 'purple', 'Odoslaná': 'purple',
  'Doručená': 'success', 'Stornovaná': 'danger', 'Vrátená': 'default',
};

type PeriodKey = 'today' | '7' | '30';

const PERIODS: { k: PeriodKey; l: string }[] = [
  { k: 'today', l: 'Dnes' },
  { k: '7', l: '7 dní' },
  { k: '30', l: '30 dní' },
];

// Rôzne hodnoty KPI pre jednotlivé obdobia.
const PERIOD_KPI: Record<PeriodKey, {
  subtitle: string;
  revLabel: string; revenue: number; revDelta: number; revSpark: number[];
  monthRevenue: number; monthDelta: number;
  orders: number; ordersLabel: string; ordersDelta: number; ordersSpark: number[];
  aov: number; aovDelta: number; aovSpark: number[];
  newCust: number; newDelta: number; newSpark: number[];
  conv: string; convDelta: number; convSpark: number[];
}> = {
  today: {
    subtitle: 'rýchly prehľad za dnes',
    revLabel: 'Tržby dnes', revenue: 2840, revDelta: 12, revSpark: [180, 210, 160, 240, 300, 260, 284],
    monthRevenue: 39180, monthDelta: 8,
    orders: 14, ordersLabel: 'Objednávky dnes', ordersDelta: 5, ordersSpark: [1, 3, 2, 4, 2, 5, 3],
    aov: 162.5, aovDelta: 1.2, aovSpark: [150, 158, 160, 162, 159, 162],
    newCust: 6, newDelta: 10, newSpark: [1, 2, 1, 0, 1, 3],
    conv: '2,1 %', convDelta: 0.2, convSpark: [1.9, 2.0, 1.8, 2.1, 2.0, 2.1],
  },
  '7': {
    subtitle: 'prehľad za posledných 7 dní',
    revLabel: 'Tržby za 7 dní', revenue: 18920, revDelta: 9, revSpark: [2.4, 2.9, 2.6, 3.1, 2.8, 3.0, 2.84],
    monthRevenue: 39180, monthDelta: 8,
    orders: 112, ordersLabel: 'Objednávky (7 dní)', ordersDelta: 6, ordersSpark: [14, 18, 12, 20, 16, 17, 15],
    aov: 168.93, aovDelta: 1.8, aovSpark: [160, 165, 168, 170, 167, 169],
    newCust: 19, newDelta: 14, newSpark: [2, 4, 3, 1, 4, 5],
    conv: '2,3 %', convDelta: 0.3, convSpark: [2.0, 2.2, 2.1, 2.4, 2.3, 2.3],
  },
  '30': {
    subtitle: 'prehľad za posledných 30 dní',
    revLabel: 'Tržby za 30 dní', revenue: 39180, revDelta: 8, revSpark: [28, 32, 36, 41, 38, 39],
    monthRevenue: 39180, monthDelta: 8,
    orders: 232, ordersLabel: 'Objednávky (30 dní)', ordersDelta: 4, ordersSpark: [42, 48, 51, 58, 62, 58],
    aov: 168.88, aovDelta: 2.1, aovSpark: [150, 155, 168, 172, 165, 168],
    newCust: 48, newDelta: 18, newSpark: [4, 6, 5, 8, 11, 14],
    conv: '2,4 %', convDelta: 0.3, convSpark: [1.8, 2.1, 2.0, 2.3, 2.4, 2.4],
  },
};

export function Dashboard() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<PeriodKey>('30');
  const kpi = PERIOD_KPI[period];

  const topProducts = [...PRODUCTS].sort((a, b) => b.sales30d - a.sales30d).slice(0, 5);
  const latestOrders = [...ORDERS].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 6);
  const lowStock = PRODUCTS.filter((p) => getStockStatus(p) !== 'Skladom').slice(0, 6);

  return (
    <div className="space-y-6 max-w-[1600px]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">Vitaj späť, Martin. Tu je {kpi.subtitle}.</p>
        </div>
        <div className="flex gap-2">
          {PERIODS.map((p) => (
            <button
              key={p.k}
              onClick={() => setPeriod(p.k)}
              className={cn('text-sm', period === p.k ? 'btn-primary' : 'btn-secondary')}
            >
              {p.l}
            </button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard label="Tržby dnes" value={formatEUR(PERIOD_KPI.today.revenue)} delta={PERIOD_KPI.today.revDelta} spark={PERIOD_KPI.today.revSpark} icon={Euro} tone="blue" onClick={() => navigate('/statistiky')} />
        <KpiCard label="Tržby tento mesiac" value={formatEUR(kpi.monthRevenue)} delta={kpi.monthDelta} spark={[28, 32, 36, 41, 38, 39]} icon={Euro} tone="emerald" onClick={() => navigate('/statistiky')} />
        <KpiCard label={kpi.ordersLabel} value={formatNumber(kpi.orders)} delta={kpi.ordersDelta} spark={kpi.ordersSpark} icon={ShoppingCart} tone="blue" onClick={() => navigate('/objednavky')} />
        <KpiCard label="Priem. hodnota obj." value={formatEUR(kpi.aov)} delta={kpi.aovDelta} spark={kpi.aovSpark} icon={Receipt} tone="violet" onClick={() => navigate('/statistiky')} />
        <KpiCard label="Noví zákazníci" value={formatNumber(kpi.newCust)} delta={kpi.newDelta} spark={kpi.newSpark} icon={UserPlus} tone="amber" onClick={() => navigate('/zakaznici')} />
        <KpiCard label="Konverzný pomer" value={kpi.conv} delta={kpi.convDelta} spark={kpi.convSpark} icon={Percent} tone="emerald" onClick={() => navigate('/statistiky')} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">Vývoj tržieb</h3>
              <p className="text-xs text-ink-500 dark:text-ink-300">Posledných 12 mesiacov</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-ink-500 dark:text-ink-300">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-navy-600" /> Tržby</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-navy-400" /> Objednávky</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_REVENUE} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#173A6B" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#173A6B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#363841" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="month" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k €`} />
                <Tooltip
                  contentStyle={{ background: 'rgba(22,24,29,0.95)', border: '1px solid #363841', borderRadius: 0, fontSize: 12 }}
                  labelStyle={{ color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value) => [formatEUR(Number(value)), 'Tržby'] as [string, string]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#173A6B" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-1">Objednávky podľa stavu</h3>
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-4">Posledných 30 dní</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ORDER_STATUS_DIST} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {ORDER_STATUS_DIST.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'rgba(22,24,29,0.95)', border: '1px solid #363841', borderRadius: 0, fontSize: 12 }} itemStyle={{ color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {ORDER_STATUS_DIST.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-ink-700 dark:text-ink-200">
                  <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="font-semibold text-ink-900 dark:text-white">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">Najpredávanejšie kategórie</h3>
            <Link to="/statistiky" className="text-xs text-navy-600 hover:text-navy-700 dark:text-navy-300 dark:hover:text-navy-200 font-medium inline-flex items-center gap-1">
              Detail <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TOP_CATEGORIES} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#363841" strokeOpacity={0.15} horizontal={false} />
                <XAxis type="number" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" stroke="#9ea1ab" fontSize={11} tickLine={false} axisLine={false} width={140} />
                <Tooltip contentStyle={{ background: 'rgba(22,24,29,0.95)', border: '1px solid #363841', borderRadius: 0, fontSize: 12 }} itemStyle={{ color: '#fff' }} cursor={{ fill: '#173A6B10' }} />
                <Bar dataKey="sales" fill="#173A6B" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">Upozornenia skladu</h3>
            </div>
            <Link to="/sklad" className="text-xs text-navy-600 hover:text-navy-700 dark:text-navy-300 dark:hover:text-navy-200 font-medium">Sklad</Link>
          </div>
          <div className="space-y-2.5">
            {lowStock.map((p) => {
              const st = getStockStatus(p);
              return (
                <div key={p.id} className="flex items-center gap-3">
                  <ProductImage color={p.imageColor} emoji={p.imageEmoji} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-ink-900 dark:text-white truncate">{p.name}</p>
                    <p className="text-[11px] text-ink-500 dark:text-ink-300">{p.brand}</p>
                  </div>
                  <Badge tone={st === 'Vypredané' ? 'danger' : 'warning'}>{p.stock} ks</Badge>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">Najnovšie objednávky</h3>
            <Link to="/objednavky" className="text-xs text-navy-600 hover:text-navy-700 dark:text-navy-300 dark:hover:text-navy-200 font-medium inline-flex items-center gap-1">
              Všetky <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800">
                  <th className="py-2 px-5">Číslo</th>
                  <th className="py-2 px-2">Zákazník</th>
                  <th className="py-2 px-2 hidden md:table-cell">Dátum</th>
                  <th className="py-2 px-2">Stav</th>
                  <th className="py-2 px-5 text-right">Suma</th>
                </tr>
              </thead>
              <tbody>
                {latestOrders.map((o) => (
                  <tr key={o.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                    <td className="py-2.5 px-5 font-medium text-ink-900 dark:text-white">
                      <Link to={`/objednavky/${o.id}`} className="hover:text-navy-600 dark:hover:text-navy-300">{o.number}</Link>
                    </td>
                    <td className="py-2.5 px-2 text-ink-700 dark:text-ink-200">{o.customerName}</td>
                    <td className="py-2.5 px-2 text-ink-500 dark:text-ink-300 hidden md:table-cell">{formatDate(o.date)}</td>
                    <td className="py-2.5 px-2">
                      <Badge tone={orderStatusTone[o.status] || 'default'}>{o.status}</Badge>
                    </td>
                    <td className="py-2.5 px-5 text-right font-semibold tabular-nums text-ink-900 dark:text-white">{formatEUR(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">
              <Package className="h-4 w-4 inline mr-1 -mt-0.5" /> Top produkty
            </h3>
            <Link to="/statistiky" className="text-xs text-navy-600 hover:text-navy-700 dark:text-navy-300 dark:hover:text-navy-200 font-medium">Detail</Link>
          </div>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-xs font-bold text-ink-400 w-4">#{i + 1}</span>
                <ProductImage color={p.imageColor} emoji={p.imageEmoji} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-ink-900 dark:text-white truncate">{p.name}</p>
                  <p className="text-[11px] text-ink-500 dark:text-ink-300">{p.sales30d} predaných · {formatEUR(p.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
