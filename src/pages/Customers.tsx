import { useState, useMemo } from 'react';
import { Search, Plus, Mail, Phone, MapPin, Calendar, Eye } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { CUSTOMERS } from '../data/customers';
import { ORDERS } from '../data/orders';
import { formatEUR, formatDate } from '../lib/utils';
import { useToast } from '../context/ToastContext';

const segmentTones: Record<string, 'success' | 'info' | 'brand'> = {
  'VIP': 'brand', 'Vracajúci sa': 'info', 'Nový': 'success',
};

export function Customers() {
  const { push } = useToast();
  const [search, setSearch] = useState('');
  const [segment, setSegment] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [selected, setSelected] = useState<typeof CUSTOMERS[number] | null>(null);

  const filtered = useMemo(() => {
    let list = CUSTOMERS;
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.city.toLowerCase().includes(s));
    }
    if (segment) list = list.filter((c) => c.segment === segment);
    return list;
  }, [search, segment]);

  const stats = {
    total: CUSTOMERS.length,
    vip: CUSTOMERS.filter((c) => c.segment === 'VIP').length,
    newC: CUSTOMERS.filter((c) => c.segment === 'Nový').length,
    avgLtv: CUSTOMERS.reduce((s, c) => s + c.ltv, 0) / CUSTOMERS.length,
  };

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Zákazníci</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">CRM pre vašich zákazníkov a ich aktivitu.</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="btn-primary text-sm">
          <Plus className="h-4 w-4" /> Pridať zákazníka
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card p-4">
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">Zákazníkov celkom</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{stats.total}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">VIP zákazníci</p>
          <p className="text-xl font-bold text-brand-500">{stats.vip}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">Noví (30 dní)</p>
          <p className="text-xl font-bold text-emerald-500">{stats.newC}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">Priem. LTV</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatEUR(stats.avgLtv)}</p>
        </div>
      </div>

      <div className="card p-3 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Hľadať meno, email, mesto..." className="input pl-10" />
        </div>
        <select value={segment} onChange={(e) => setSegment(e.target.value)} className="input lg:w-48">
          <option value="">Všetky segmenty</option>
          <option>VIP</option><option>Vracajúci sa</option><option>Nový</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                <th className="py-3 px-4">Zákazník</th>
                <th className="py-3 px-2 hidden lg:table-cell">Kontakt</th>
                <th className="py-3 px-2 hidden md:table-cell">Mesto</th>
                <th className="py-3 px-2 text-center hidden md:table-cell">Obj.</th>
                <th className="py-3 px-2 text-right">LTV</th>
                <th className="py-3 px-2 hidden lg:table-cell">Posledná</th>
                <th className="py-3 px-2">Segment</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                  <td className="py-3 px-4">
                    <button onClick={() => setSelected(c)} className="flex items-center gap-3 text-left">
                      <div className="h-9 w-9 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ background: c.avatarColor }}>
                        {c.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-medium text-ink-900 dark:text-white">{c.name}</p>
                        <p className="text-xs text-ink-500 dark:text-ink-300 lg:hidden">{c.email}</p>
                      </div>
                    </button>
                  </td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200 hidden lg:table-cell">
                    <p className="text-xs">{c.email}</p>
                    <p className="text-xs text-ink-500 dark:text-ink-400">{c.phone}</p>
                  </td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200 hidden md:table-cell">{c.city}</td>
                  <td className="py-3 px-2 text-center text-ink-900 dark:text-white font-medium hidden md:table-cell">{c.ordersCount}</td>
                  <td className="py-3 px-2 text-right font-semibold text-ink-900 dark:text-white">{formatEUR(c.ltv)}</td>
                  <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden lg:table-cell">{formatDate(c.lastOrder)}</td>
                  <td className="py-3 px-2">
                    <Badge tone={segmentTones[c.segment]}>{c.segment}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => setSelected(c)} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300">
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Pridať zákazníka" size="md"
        footer={<>
          <button className="btn-secondary" onClick={() => setAddOpen(false)}>Zrušiť</button>
          <button className="btn-primary" onClick={() => { push('Zákazník pridaný'); setAddOpen(false); }}>Uložiť</button>
        </>}
      >
        <div className="space-y-4">
          <div><label className="label">Meno a priezvisko</label><input className="input" /></div>
          <div><label className="label">E-mail</label><input type="email" className="input" /></div>
          <div><label className="label">Telefón</label><input className="input" /></div>
          <div><label className="label">Adresa</label><input className="input" /></div>
          <div><label className="label">Segment</label><select className="input"><option>Nový</option><option>Vracajúci sa</option><option>VIP</option></select></div>
        </div>
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} size="2xl">
        {selected && <CustomerDetail customer={selected} />}
      </Modal>
    </div>
  );
}

function CustomerDetail({ customer }: { customer: typeof CUSTOMERS[number] }) {
  const myOrders = ORDERS.filter((o) => o.customerId === customer.id);
  return (
    <div>
      <div className="flex items-start gap-4 mb-5 pb-5 border-b border-ink-200 dark:border-ink-800">
        <div className="h-16 w-16 rounded-full flex items-center justify-center text-white text-xl font-bold" style={{ background: customer.avatarColor }}>
          {customer.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-xl font-bold text-ink-900 dark:text-white">{customer.name}</h3>
            <Badge tone={segmentTones[customer.segment]}>{customer.segment}</Badge>
            {customer.tags.map((t) => <Badge key={t} tone="default">{t}</Badge>)}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm text-ink-700 dark:text-ink-200">
            <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-ink-400" /> {customer.email}</p>
            <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-ink-400" /> {customer.phone}</p>
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-ink-400" /> {customer.address}</p>
            <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-ink-400" /> Reg. {formatDate(customer.registeredAt)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-ink-50 dark:bg-ink-800/50 rounded-lg p-3 text-center">
          <p className="text-xs text-ink-500 dark:text-ink-300">Objednávok</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{customer.ordersCount}</p>
        </div>
        <div className="bg-ink-50 dark:bg-ink-800/50 rounded-lg p-3 text-center">
          <p className="text-xs text-ink-500 dark:text-ink-300">Celkom utratil (LTV)</p>
          <p className="text-xl font-bold text-brand-500">{formatEUR(customer.ltv)}</p>
        </div>
        <div className="bg-ink-50 dark:bg-ink-800/50 rounded-lg p-3 text-center">
          <p className="text-xs text-ink-500 dark:text-ink-300">Priem. obj.</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatEUR(customer.avgOrder)}</p>
        </div>
      </div>

      {customer.note && (
        <div className="mb-5 p-3 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
          <p className="text-xs font-semibold uppercase text-amber-700 dark:text-amber-400 mb-1">Interná poznámka</p>
          <p className="text-sm text-amber-900 dark:text-amber-200">{customer.note}</p>
        </div>
      )}

      <div>
        <h4 className="font-semibold text-ink-900 dark:text-white mb-3">História objednávok</h4>
        {myOrders.length === 0 ? (
          <p className="text-sm text-ink-500 dark:text-ink-300">Žiadne objednávky.</p>
        ) : (
          <div className="space-y-2">
            {myOrders.map((o) => (
              <div key={o.id} className="flex items-center justify-between p-2.5 rounded-lg bg-ink-50 dark:bg-ink-800/50">
                <div>
                  <p className="font-medium text-ink-900 dark:text-white text-sm">{o.number}</p>
                  <p className="text-xs text-ink-500 dark:text-ink-300">{formatDate(o.date)} · {o.items.length} položiek</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-ink-900 dark:text-white">{formatEUR(o.total)}</p>
                  <Badge tone={o.status === 'Doručená' ? 'success' : o.status === 'Stornovaná' ? 'danger' : 'info'}>{o.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
