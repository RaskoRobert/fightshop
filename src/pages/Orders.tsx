import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Printer } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { ORDERS } from '../data/orders';
import { formatEUR, formatDate } from '../lib/utils';
import { useToast } from '../context/ToastContext';

const statusTones: Record<string, 'info' | 'warning' | 'purple' | 'success' | 'danger' | 'default'> = {
  'Nová': 'info', 'Spracováva sa': 'warning', 'Pripravená': 'purple', 'Odoslaná': 'purple',
  'Doručená': 'success', 'Stornovaná': 'danger', 'Vrátená': 'default',
};

const paymentTones: Record<string, 'info' | 'warning' | 'purple' | 'default'> = {
  'Kartou': 'info', 'Prevodom': 'purple', 'Dobierka': 'warning',
};

export function Orders() {
  const { push } = useToast();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [payment, setPayment] = useState('');
  const [period, setPeriod] = useState('30');

  const filtered = useMemo(() => {
    let list = ORDERS;
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((o) => o.number.toLowerCase().includes(s) || o.customerName.toLowerCase().includes(s) || o.email.toLowerCase().includes(s));
    }
    if (status) list = list.filter((o) => o.status === status);
    if (payment) list = list.filter((o) => o.payment === payment);
    return list;
  }, [search, status, payment]);

  const totals = useMemo(() => ({
    count: filtered.length,
    revenue: filtered.filter((o) => o.status !== 'Stornovaná').reduce((s, o) => s + o.total, 0),
    pending: filtered.filter((o) => ['Nová', 'Spracováva sa', 'Pripravená'].includes(o.status)).length,
  }), [filtered]);

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Objednávky</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">Spravujte všetky objednávky a ich stavy.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => push('Export pripravený – demo')} className="btn-secondary text-sm">Export CSV</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="card p-4">
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">Objednávok celkom</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{totals.count}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">Tržby (bez storno)</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatEUR(totals.revenue)}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">Čakajú na spracovanie</p>
          <p className="text-xl font-bold text-amber-500">{totals.pending}</p>
        </div>
      </div>

      <div className="card p-3 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Hľadať číslo objednávky, zákazníka..." className="input pl-10" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input lg:w-48">
          <option value="">Všetky stavy</option>
          <option>Nová</option><option>Spracováva sa</option><option>Pripravená</option><option>Odoslaná</option><option>Doručená</option><option>Stornovaná</option><option>Vrátená</option>
        </select>
        <select value={payment} onChange={(e) => setPayment(e.target.value)} className="input lg:w-44">
          <option value="">Všetky platby</option>
          <option>Kartou</option><option>Prevodom</option><option>Dobierka</option>
        </select>
        <select value={period} onChange={(e) => setPeriod(e.target.value)} className="input lg:w-40">
          <option value="7">7 dní</option><option value="30">30 dní</option><option value="90">90 dní</option><option value="all">Všetko</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                <th className="py-3 px-4">Číslo</th>
                <th className="py-3 px-2 hidden md:table-cell">Dátum</th>
                <th className="py-3 px-2">Zákazník</th>
                <th className="py-3 px-2 text-center hidden md:table-cell">Položiek</th>
                <th className="py-3 px-2 hidden lg:table-cell">Doprava</th>
                <th className="py-3 px-2 hidden lg:table-cell">Platba</th>
                <th className="py-3 px-2">Stav</th>
                <th className="py-3 px-2 text-right">Suma</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                  <td className="py-3 px-4">
                    <Link to={`/objednavky/${o.id}`} className="font-semibold text-ink-900 dark:text-white hover:text-brand-500">{o.number}</Link>
                  </td>
                  <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden md:table-cell">{formatDate(o.date)}</td>
                  <td className="py-3 px-2">
                    <p className="font-medium text-ink-900 dark:text-white">{o.customerName}</p>
                    <p className="text-xs text-ink-500 dark:text-ink-300">{o.email}</p>
                  </td>
                  <td className="py-3 px-2 text-center text-ink-700 dark:text-ink-200 hidden md:table-cell">{o.items.reduce((s, i) => s + i.qty, 0)}</td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200 text-xs hidden lg:table-cell">{o.shippingMethod}</td>
                  <td className="py-3 px-2 hidden lg:table-cell">
                    <Badge tone={paymentTones[o.payment] || 'default'}>{o.payment}</Badge>
                  </td>
                  <td className="py-3 px-2">
                    <Badge tone={statusTones[o.status] || 'default'}>{o.status}</Badge>
                  </td>
                  <td className="py-3 px-2 text-right font-semibold text-ink-900 dark:text-white">{formatEUR(o.total)}</td>
                  <td className="py-3 px-4 text-right">
                    <Link to={`/objednavky/${o.id}`} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300 inline-block" title="Zobraziť">
                      <Eye className="h-4 w-4" />
                    </Link>
                    <button onClick={() => push(`Štítok DPD pre ${o.number} – demo`)} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Štítok DPD">
                      <Printer className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
