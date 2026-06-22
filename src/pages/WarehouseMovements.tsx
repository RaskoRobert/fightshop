import { Link } from 'react-router-dom';
import { ChevronLeft, FileSpreadsheet, ArrowDownToLine, ArrowUpFromLine, RotateCcw, ClipboardEdit, ArrowLeftRight } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { STOCK_MOVEMENTS } from '../data/movements';
import type { StockMovement } from '../types';
import { formatDateTime, cn } from '../lib/utils';
import { useToast } from '../context/ToastContext';

function movementTone(type: StockMovement['type']) {
  return type === 'Príjem' ? 'success' : type === 'Výdaj' ? 'info' : type === 'Vrátenie' ? 'purple' : type === 'Presun' ? 'navy' : 'warning';
}

export function WarehouseMovements() {
  const { push } = useToast();
  const stats = {
    in: STOCK_MOVEMENTS.filter((m) => m.type === 'Príjem').reduce((s, m) => s + m.qty, 0),
    out: -STOCK_MOVEMENTS.filter((m) => m.type === 'Výdaj').reduce((s, m) => s + m.qty, 0),
    transfers: STOCK_MOVEMENTS.filter((m) => m.type === 'Presun').length,
    correction: STOCK_MOVEMENTS.filter((m) => m.type === 'Korekcia').length,
    returns: STOCK_MOVEMENTS.filter((m) => m.type === 'Vrátenie').length,
  };

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <Link to="/sklad" className="text-sm text-ink-500 dark:text-ink-300 hover:text-navy-600 dark:hover:text-navy-300 inline-flex items-center gap-1 mb-2">
          <ChevronLeft className="h-4 w-4" /> Späť na sklad
        </Link>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Skladové pohyby a inventúra</h1>
            <p className="text-sm text-ink-500 dark:text-ink-300">Príjmy, výdaje, korekcie a vrátenia v celom sklade.</p>
          </div>
          <button onClick={() => push('Export pohybov pripravený – demo')} className="btn-secondary text-sm">
            <FileSpreadsheet className="h-4 w-4" /> Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="card p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-fs bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
            <ArrowDownToLine className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-ink-500 dark:text-ink-300">Príjem (30 dní)</p>
            <p className="text-lg font-bold text-ink-900 dark:text-white">+{stats.in} ks</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-fs bg-navy-500/15 text-navy-600 dark:text-navy-300 flex items-center justify-center">
            <ArrowUpFromLine className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-ink-500 dark:text-ink-300">Výdaj (30 dní)</p>
            <p className="text-lg font-bold text-ink-900 dark:text-white">−{stats.out} ks</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-fs bg-navy-500/15 text-navy-600 dark:text-navy-300 flex items-center justify-center">
            <ArrowLeftRight className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-ink-500 dark:text-ink-300">Presuny medzi skladmi</p>
            <p className="text-lg font-bold text-ink-900 dark:text-white">{stats.transfers}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-fs bg-amber-500/15 text-amber-500 flex items-center justify-center">
            <ClipboardEdit className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-ink-500 dark:text-ink-300">Korekcie</p>
            <p className="text-lg font-bold text-ink-900 dark:text-white">{stats.correction}</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-fs bg-violet-500/15 text-violet-500 flex items-center justify-center">
            <RotateCcw className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-ink-500 dark:text-ink-300">Vrátenia</p>
            <p className="text-lg font-bold text-ink-900 dark:text-white">{stats.returns}</p>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                <th className="py-3 px-4">Dátum</th>
                <th className="py-3 px-2">Produkt</th>
                <th className="py-3 px-2">Typ</th>
                <th className="py-3 px-2 hidden md:table-cell">Sklad</th>
                <th className="py-3 px-2 text-right">Množstvo</th>
                <th className="py-3 px-2">Používateľ</th>
                <th className="py-3 px-4">Poznámka</th>
              </tr>
            </thead>
            <tbody>
              {STOCK_MOVEMENTS.map((m) => (
                <tr key={m.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                  <td className="py-3 px-4 text-ink-500 dark:text-ink-300 text-xs">{formatDateTime(m.date)}</td>
                  <td className="py-3 px-2 text-ink-900 dark:text-white">
                    <span className="font-medium">{m.productName}</span>
                    {m.variant && <span className="text-ink-500 dark:text-ink-300"> · {m.variant}</span>}
                  </td>
                  <td className="py-3 px-2">
                    <Badge tone={movementTone(m.type)}>{m.type}</Badge>
                  </td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200 text-xs hidden md:table-cell whitespace-nowrap">
                    {m.type === 'Presun' && m.warehouseTo ? (
                      <span className="inline-flex items-center gap-1">{m.warehouse} <ArrowLeftRight className="h-3 w-3 text-navy-600 dark:text-navy-300" /> {m.warehouseTo}</span>
                    ) : (m.warehouse || '—')}
                  </td>
                  <td className={cn('py-3 px-2 text-right font-semibold tabular-nums', m.type === 'Presun' ? 'text-navy-600 dark:text-navy-300' : m.qty >= 0 ? 'text-emerald-500' : 'text-red-500')}>
                    {m.type === 'Presun' ? `${m.qty} ks` : `${m.qty >= 0 ? '+' : ''}${m.qty}`}
                  </td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200">{m.user}</td>
                  <td className="py-3 px-4 text-ink-500 dark:text-ink-300 text-xs">{m.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
