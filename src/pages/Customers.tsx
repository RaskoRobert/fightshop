import { useState, useMemo } from 'react';
import { Search, Plus, Mail, Phone, MapPin, Calendar, Eye, Pencil, Save } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { CUSTOMERS } from '../data/customers';
import { ORDERS } from '../data/orders';
import { formatEUR, formatDate } from '../lib/utils';
import { useToast } from '../context/ToastContext';
import type { Customer, CustomerSegment } from '../types';

const segmentTones: Record<string, 'success' | 'info' | 'navy'> = {
  'VIP': 'navy', 'Vracajúci sa': 'info', 'Nový': 'success',
};

const AVATAR_COLORS = ['#D32D2A', '#173A6B', '#0a8f4a', '#8f4a0a', '#5a0a8f', '#8f5a0a', '#0a8f8f', '#8f0a5a'];

export function Customers() {
  const { push } = useToast();
  const [customers, setCustomers] = useState<Customer[]>(() => [...CUSTOMERS]);
  const [search, setSearch] = useState('');
  const [segment, setSegment] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [selected, setSelected] = useState<Customer | null>(null);
  const [editCustomer, setEditCustomer] = useState<Customer | null>(null);

  const upsertCustomer = (c: Customer) => {
    const idx = CUSTOMERS.findIndex((x) => x.id === c.id);
    if (idx >= 0) {
      CUSTOMERS[idx] = c;
      setCustomers((arr) => arr.map((x) => (x.id === c.id ? c : x)));
      push(`Zákazník „${c.name}" bol uložený`);
    } else {
      CUSTOMERS.unshift(c);
      setCustomers((arr) => [c, ...arr]);
      push(`Zákazník „${c.name}" bol pridaný`);
    }
    setEditCustomer(null);
    setAddOpen(false);
  };

  const filtered = useMemo(() => {
    let list = customers;
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.city.toLowerCase().includes(s));
    }
    if (segment) list = list.filter((c) => c.segment === segment);
    return list;
  }, [customers, search, segment]);

  const stats = {
    total: customers.length,
    vip: customers.filter((c) => c.segment === 'VIP').length,
    newC: customers.filter((c) => c.segment === 'Nový').length,
    avgLtv: customers.length ? customers.reduce((s, c) => s + c.ltv, 0) / customers.length : 0,
  };

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Zákazníci</h1>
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
          <p className="text-xl font-bold text-navy-600 dark:text-navy-300">{stats.vip}</p>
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
                  <td className="py-3 px-2 text-center text-ink-900 dark:text-white font-medium tabular-nums hidden md:table-cell">{c.ordersCount}</td>
                  <td className="py-3 px-2 text-right font-semibold text-ink-900 dark:text-white tabular-nums">{formatEUR(c.ltv)}</td>
                  <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden lg:table-cell">{formatDate(c.lastOrder)}</td>
                  <td className="py-3 px-2">
                    <Badge tone={segmentTones[c.segment]}>{c.segment}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button onClick={() => setSelected(c)} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Zobraziť">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button onClick={() => setEditCustomer(c)} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Upraviť">
                      <Pencil className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Pridať zákazníka" size="lg">
        <CustomerForm customer={null} onSave={upsertCustomer} onCancel={() => setAddOpen(false)} />
      </Modal>

      {/* Edit modal */}
      <Modal open={!!editCustomer} onClose={() => setEditCustomer(null)} title="Upraviť zákazníka" description="Manuálna úprava údajov zákazníka." size="lg">
        {editCustomer && <CustomerForm key={editCustomer.id} customer={editCustomer} onSave={upsertCustomer} onCancel={() => setEditCustomer(null)} />}
      </Modal>

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} size="2xl">
        {selected && <CustomerDetail customer={selected} onEdit={() => { const c = selected; setSelected(null); setEditCustomer(c); }} />}
      </Modal>
    </div>
  );
}

function CustomerForm({ customer, onSave, onCancel }: { customer: Customer | null; onSave: (c: Customer) => void; onCancel: () => void }) {
  const { push } = useToast();
  const [name, setName] = useState(customer?.name ?? '');
  const [email, setEmail] = useState(customer?.email ?? '');
  const [phone, setPhone] = useState(customer?.phone ?? '');
  const [city, setCity] = useState(customer?.city ?? '');
  const [address, setAddress] = useState(customer?.address ?? '');
  const [segment, setSegment] = useState<CustomerSegment>(customer?.segment ?? 'Nový');
  const [tags, setTags] = useState((customer?.tags ?? []).join(', '));
  const [note, setNote] = useState(customer?.note ?? '');
  const [ordersCount, setOrdersCount] = useState(String(customer?.ordersCount ?? 0));
  const [ltv, setLtv] = useState(String(customer?.ltv ?? 0));
  const [avgOrder, setAvgOrder] = useState(String(customer?.avgOrder ?? 0));

  const save = () => {
    if (!name.trim()) { push('Zadajte meno zákazníka', 'error'); return; }
    const updated: Customer = {
      id: customer?.id ?? `c-new-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      ordersCount: Number(ordersCount) || 0,
      ltv: Number(ltv) || 0,
      avgOrder: Number(avgOrder) || 0,
      lastOrder: customer?.lastOrder ?? '2026-06-22',
      segment,
      registeredAt: customer?.registeredAt ?? '2026-06-22',
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      note: note.trim() || undefined,
      avatarColor: customer?.avatarColor ?? AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    };
    onSave(updated);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Meno a priezvisko</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ján Novák" /></div>
        <div><label className="label">E-mail</label><input type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jan.novak@email.sk" /></div>
        <div><label className="label">Telefón</label><input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+421 9xx xxx xxx" /></div>
        <div><label className="label">Mesto</label><input className="input" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Bratislava" /></div>
        <div className="md:col-span-2"><label className="label">Adresa</label><input className="input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Ulica 12, 000 00 Mesto" /></div>
        <div>
          <label className="label">Segment</label>
          <select className="input" value={segment} onChange={(e) => setSegment(e.target.value as CustomerSegment)}>
            <option value="Nový">Nový</option>
            <option value="Vracajúci sa">Vracajúci sa</option>
            <option value="VIP">VIP</option>
          </select>
        </div>
        <div><label className="label">Štítky (oddelené čiarkou)</label><input className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="MMA, Stáli zákazníci" /></div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div><label className="label">Počet objednávok</label><input className="input" type="number" value={ordersCount} onChange={(e) => setOrdersCount(e.target.value)} /></div>
        <div><label className="label">LTV (€)</label><input className="input" type="number" step="0.01" value={ltv} onChange={(e) => setLtv(e.target.value)} /></div>
        <div><label className="label">Priem. obj. (€)</label><input className="input" type="number" step="0.01" value={avgOrder} onChange={(e) => setAvgOrder(e.target.value)} /></div>
      </div>

      <div>
        <label className="label">Interná poznámka</label>
        <textarea className="input min-h-[70px]" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Voliteľná poznámka o zákazníkovi..." />
      </div>

      <div className="flex justify-end gap-2 pt-3 border-t border-ink-200 dark:border-ink-800">
        <button className="btn-secondary" onClick={onCancel}>Zrušiť</button>
        <button className="btn-primary" onClick={save}><Save className="h-4 w-4" /> {customer ? 'Uložiť zmeny' : 'Pridať zákazníka'}</button>
      </div>
    </div>
  );
}

function CustomerDetail({ customer, onEdit }: { customer: Customer; onEdit: () => void }) {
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
            <button onClick={onEdit} className="btn-secondary text-xs py-1 ml-auto">
              <Pencil className="h-3.5 w-3.5" /> Upraviť
            </button>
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
        <div className="bg-ink-50 dark:bg-ink-800/50 rounded-fs p-3 text-center">
          <p className="text-xs text-ink-500 dark:text-ink-300">Objednávok</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white tabular-nums">{customer.ordersCount}</p>
        </div>
        <div className="bg-ink-50 dark:bg-ink-800/50 rounded-fs p-3 text-center">
          <p className="text-xs text-ink-500 dark:text-ink-300">Celkom utratil (LTV)</p>
          <p className="text-xl font-bold text-navy-600 dark:text-navy-300 tabular-nums">{formatEUR(customer.ltv)}</p>
        </div>
        <div className="bg-ink-50 dark:bg-ink-800/50 rounded-fs p-3 text-center">
          <p className="text-xs text-ink-500 dark:text-ink-300">Priem. obj.</p>
          <p className="text-xl font-bold text-ink-900 dark:text-white tabular-nums">{formatEUR(customer.avgOrder)}</p>
        </div>
      </div>

      {customer.note && (
        <div className="mb-5 p-3 rounded-fs bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
          <p className="text-xs font-semibold uppercase text-amber-700 dark:text-amber-400 mb-1">Interná poznámka</p>
          <p className="text-sm text-amber-900 dark:text-amber-200">{customer.note}</p>
        </div>
      )}

      <div>
        <h4 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-3">História objednávok</h4>
        {myOrders.length === 0 ? (
          <p className="text-sm text-ink-500 dark:text-ink-300">Žiadne objednávky.</p>
        ) : (
          <div className="space-y-2">
            {myOrders.map((o) => (
              <div key={o.id} className="flex items-center justify-between p-2.5 rounded-fs bg-ink-50 dark:bg-ink-800/50">
                <div>
                  <p className="font-medium text-ink-900 dark:text-white text-sm">{o.number}</p>
                  <p className="text-xs text-ink-500 dark:text-ink-300">{formatDate(o.date)} · {o.items.length} položiek</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-ink-900 dark:text-white tabular-nums">{formatEUR(o.total)}</p>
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
