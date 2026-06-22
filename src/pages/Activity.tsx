import { useState, useMemo } from 'react';
import { Search, Download, ShieldAlert, Activity as ActivityIcon, Users, LogIn, ClipboardList } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { ACTIVITY_LOG } from '../data/activity';
import { TEAM } from '../data/team';
import type { ActivityType } from '../types';
import { formatDateTime, cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const TYPES: ActivityType[] = ['Prihlásenie', 'Objednávka', 'Sklad', 'Produkt', 'Faktúra', 'Zákazník', 'Marketing', 'Nastavenia', 'Tím'];

const typeTone: Record<ActivityType, 'neutral' | 'info' | 'success' | 'purple' | 'warning' | 'navy' | 'default'> = {
  'Prihlásenie': 'neutral',
  'Objednávka': 'info',
  'Sklad': 'success',
  'Produkt': 'purple',
  'Faktúra': 'warning',
  'Zákazník': 'navy',
  'Marketing': 'purple',
  'Nastavenia': 'default',
  'Tím': 'warning',
};

const TODAY = '2026-06-22';
const colorByUser: Record<string, string> = Object.fromEntries(TEAM.map((t) => [t.name, t.avatarColor]));
const initials = (name: string) => name.split(' ').map((p) => p[0]).join('').slice(0, 2);

export function Activity() {
  const { user } = useAuth();
  const { push } = useToast();
  const [search, setSearch] = useState('');
  const [userF, setUserF] = useState('');
  const [typeF, setTypeF] = useState('');

  const users = useMemo(() => [...new Set(ACTIVITY_LOG.map((l) => l.user))].sort(), []);

  const filtered = useMemo(() => {
    let list = [...ACTIVITY_LOG].sort((a, b) => +new Date(b.timestamp) - +new Date(a.timestamp));
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((l) => l.user.toLowerCase().includes(s) || l.action.toLowerCase().includes(s) || (l.target || '').toLowerCase().includes(s));
    }
    if (userF) list = list.filter((l) => l.user === userF);
    if (typeF) list = list.filter((l) => l.type === typeF);
    return list;
  }, [search, userF, typeF]);

  const stats = useMemo(() => ({
    total: ACTIVITY_LOG.length,
    today: ACTIVITY_LOG.filter((l) => l.timestamp.startsWith(TODAY)).length,
    activeUsers: new Set(ACTIVITY_LOG.filter((l) => l.timestamp.startsWith(TODAY)).map((l) => l.user)).size,
    logins: ACTIVITY_LOG.filter((l) => l.type === 'Prihlásenie' && l.timestamp.startsWith(TODAY) && !l.action.includes('Neúspešné')).length,
  }), []);

  // Prístup iba pre administrátora.
  if (user?.role !== 'Administrátor') {
    return (
      <div className="max-w-md mx-auto mt-10 card p-10 text-center">
        <div className="h-14 w-14 mx-auto mb-4 bg-brand-100 dark:bg-brand-600/15 flex items-center justify-center">
          <ShieldAlert className="h-7 w-7 text-brand-600" />
        </div>
        <h1 className="text-lg font-bold uppercase tracking-tight text-ink-900 dark:text-white mb-1">Prístup zamietnutý</h1>
        <p className="text-sm text-ink-500 dark:text-ink-300">Záznam aktivity je dostupný iba pre rolu <strong>Administrátor</strong>.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Záznam aktivity</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">Kompletný audit log úkonov všetkých používateľov CRM. Viditeľné iba pre administrátora.</p>
        </div>
        <button onClick={() => push('Export audit logu pripravený – demo')} className="btn-secondary text-sm self-start">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><ClipboardList className="h-4 w-4 text-navy-600 dark:text-navy-300" /> Záznamov spolu</div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{stats.total}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><ActivityIcon className="h-4 w-4 text-emerald-500" /> Záznamov dnes</div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{stats.today}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><Users className="h-4 w-4 text-violet-500" /> Aktívni dnes</div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{stats.activeUsers}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1"><LogIn className="h-4 w-4 text-amber-500" /> Prihlásení dnes</div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{stats.logins}</p>
        </div>
      </div>

      <div className="card p-3 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Hľadať používateľa, akciu alebo cieľ..." className="input pl-10" />
        </div>
        <select value={userF} onChange={(e) => setUserF(e.target.value)} className="input lg:w-56">
          <option value="">Všetci používatelia</option>
          {users.map((u) => <option key={u}>{u}</option>)}
        </select>
        <select value={typeF} onChange={(e) => setTypeF(e.target.value)} className="input lg:w-48">
          <option value="">Všetky typy</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                <th className="py-3 px-4">Čas</th>
                <th className="py-3 px-2">Používateľ</th>
                <th className="py-3 px-2">Typ</th>
                <th className="py-3 px-2">Akcia</th>
                <th className="py-3 px-4 hidden lg:table-cell">IP adresa</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                  <td className="py-3 px-4 text-ink-500 dark:text-ink-300 text-xs whitespace-nowrap">{formatDateTime(l.timestamp)}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 flex items-center justify-center text-white text-[11px] font-semibold shrink-0" style={{ background: colorByUser[l.user] || '#173A6B' }}>
                        {initials(l.user)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-ink-900 dark:text-white whitespace-nowrap">{l.user}</p>
                        <p className="text-[11px] text-ink-500 dark:text-ink-300">{l.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2"><Badge tone={typeTone[l.type]}>{l.type}</Badge></td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200">
                    <span className={cn(l.action.includes('Neúspešné') && 'text-brand-600 dark:text-brand-400 font-medium')}>{l.action}</span>
                    {l.target && <span className="text-ink-500 dark:text-ink-300"> · <span className="font-mono text-xs">{l.target}</span></span>}
                  </td>
                  <td className="py-3 px-4 text-ink-500 dark:text-ink-300 font-mono text-xs hidden lg:table-cell">{l.ip}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="py-10 text-center text-sm text-ink-500 dark:text-ink-300">Žiadne záznamy pre zvolený filter.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
