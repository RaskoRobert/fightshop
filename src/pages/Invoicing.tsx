import { useState, useMemo } from 'react';
import { Eye, Download, Mail, Search, FileText, CheckCircle2, AlertCircle, XCircle, RefreshCw, Plus, Pencil, Plug, Save, Trash2 } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { INVOICES } from '../data/invoices';
import { formatEUR, formatDate } from '../lib/utils';
import { useToast } from '../context/ToastContext';
import type { Invoice, InvoiceStatus, PaymentMethod } from '../types';

const statusTones: Record<string, 'success' | 'warning' | 'danger' | 'default'> = {
  'Zaplatená': 'success', 'Nezaplatená': 'warning', 'Po splatnosti': 'danger', 'Stornovaná': 'default',
};

export function Invoicing() {
  const { push } = useToast();
  const [invoices, setInvoices] = useState<Invoice[]>(() => [...INVOICES]);
  const [search, setSearch] = useState('');
  const [statusF, setStatusF] = useState('');
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [editInvoice, setEditInvoice] = useState<Invoice | null>(null);

  const upsertInvoice = (inv: Invoice) => {
    const idx = INVOICES.findIndex((x) => x.id === inv.id);
    if (idx >= 0) {
      INVOICES[idx] = inv;
      setInvoices((arr) => arr.map((x) => (x.id === inv.id ? inv : x)));
      push(`Faktúra ${inv.number} bola uložená`);
    } else {
      INVOICES.unshift(inv);
      setInvoices((arr) => [inv, ...arr]);
      push(`Faktúra ${inv.number} bola vytvorená`);
    }
    setEditInvoice(null);
  };

  const newInvoice = () => {
    const maxNum = invoices.reduce((m, i) => {
      const n = parseInt(i.number.replace(/\D/g, ''), 10);
      return isNaN(n) ? m : Math.max(m, n);
    }, 20260042);
    const blank: Invoice = {
      id: `i-new-${Date.now()}`,
      number: `FA${maxNum + 1}`,
      date: '2026-06-22',
      dueDate: '2026-07-06',
      customerId: '',
      customerName: '',
      customerAddress: '',
      items: [{ name: '', qty: 1, price: 0, vatRate: 20 }],
      subtotal: 0,
      vat: 0,
      total: 0,
      status: 'Nezaplatená',
      payment: 'Prevodom',
      variableSymbol: '',
    };
    setEditInvoice(blank);
  };

  const filtered = useMemo(() => {
    let list = invoices;
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((i) => i.number.toLowerCase().includes(s) || i.customerName.toLowerCase().includes(s));
    }
    if (statusF) list = list.filter((i) => i.status === statusF);
    return list;
  }, [invoices, search, statusF]);

  const stats = {
    invoiced: invoices.filter((i) => i.status !== 'Stornovaná').reduce((s, i) => s + i.total, 0),
    paid: invoices.filter((i) => i.status === 'Zaplatená').reduce((s, i) => s + i.total, 0),
    overdue: invoices.filter((i) => i.status === 'Po splatnosti').reduce((s, i) => s + i.total, 0),
    pending: invoices.filter((i) => i.status === 'Nezaplatená').reduce((s, i) => s + i.total, 0),
  };

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Fakturácia</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">Faktúry sa generujú automaticky pri zmene objednávky na „Odoslaná" alebo „Zaplatená" a synchronizujú sa do <strong>mPohoda</strong>. Možná je aj manuálna úprava.</p>
        </div>
        <div className="flex gap-2 self-start">
          <button onClick={newInvoice} className="btn-secondary text-sm">
            <Plus className="h-4 w-4" /> Nová faktúra
          </button>
          <button onClick={() => push('Faktúry synchronizované s mPohoda – demo')} className="btn-primary text-sm">
            <RefreshCw className="h-4 w-4" /> Synchronizovať s mPohoda
          </button>
        </div>
      </div>

      {/* mPohoda integration strip */}
      <div className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 border-l-emerald-500">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-fs bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
            <Plug className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink-900 dark:text-white flex items-center gap-2">
              mPohoda <Badge tone="success">Pripojené</Badge>
            </p>
            <p className="text-xs text-ink-500 dark:text-ink-300">
              Posledná synchronizácia: dnes 14:32 · {invoices.length} faktúr odoslaných do účtovníctva
            </p>
          </div>
        </div>
        <button onClick={() => push('Synchronizácia s mPohoda spustená – demo')} className="btn-secondary text-sm self-start sm:self-auto">
          <RefreshCw className="h-4 w-4" /> Synchronizovať teraz
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <FileText className="h-4 w-4 text-navy-600 dark:text-navy-400" /> Vyfakturované (mesiac)
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatEUR(stats.invoiced)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Zaplatené
          </div>
          <p className="text-xl font-bold text-emerald-500">{formatEUR(stats.paid)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <AlertCircle className="h-4 w-4 text-amber-500" /> Nezaplatené
          </div>
          <p className="text-xl font-bold text-amber-500">{formatEUR(stats.pending)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <XCircle className="h-4 w-4 text-red-500" /> Po splatnosti
          </div>
          <p className="text-xl font-bold text-red-500">{formatEUR(stats.overdue)}</p>
        </div>
      </div>

      <div className="card p-3 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Hľadať číslo faktúry, zákazníka..." className="input pl-10" />
        </div>
        <select value={statusF} onChange={(e) => setStatusF(e.target.value)} className="input lg:w-48">
          <option value="">Všetky stavy</option>
          <option>Zaplatená</option><option>Nezaplatená</option><option>Po splatnosti</option><option>Stornovaná</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                <th className="py-3 px-4">Číslo faktúry</th>
                <th className="py-3 px-2">Dátum</th>
                <th className="py-3 px-2 hidden md:table-cell">Splatnosť</th>
                <th className="py-3 px-2">Zákazník</th>
                <th className="py-3 px-2 hidden lg:table-cell">Platba</th>
                <th className="py-3 px-2 text-right hidden md:table-cell">DPH 20 %</th>
                <th className="py-3 px-2 text-right">Suma</th>
                <th className="py-3 px-2">Stav</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                  <td className="py-3 px-4 font-semibold text-ink-900 dark:text-white">
                    <button onClick={() => setSelected(inv)} className="hover:text-navy-600 dark:hover:text-navy-300">{inv.number}</button>
                  </td>
                  <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs">{formatDate(inv.date)}</td>
                  <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden md:table-cell">{formatDate(inv.dueDate)}</td>
                  <td className="py-3 px-2 text-ink-900 dark:text-white">{inv.customerName}</td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200 hidden lg:table-cell">{inv.payment}</td>
                  <td className="py-3 px-2 text-right text-ink-500 dark:text-ink-300 hidden md:table-cell tabular-nums">{formatEUR(inv.vat)}</td>
                  <td className="py-3 px-2 text-right font-semibold text-ink-900 dark:text-white tabular-nums">{formatEUR(inv.total)}</td>
                  <td className="py-3 px-2">
                    <Badge tone={statusTones[inv.status] || 'default'}>{inv.status}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => setSelected(inv)} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Zobraziť"><Eye className="h-4 w-4" /></button>
                    <button onClick={() => setEditInvoice(inv)} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Upraviť"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => push(`PDF ${inv.number} stiahnuté – demo`)} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Stiahnuť PDF"><Download className="h-4 w-4" /></button>
                    <button onClick={() => push(`Faktúra ${inv.number} odoslaná emailom – demo`)} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Odoslať email"><Mail className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Náhľad faktúry" size="2xl"
        footer={<>
          <button className="btn-secondary" onClick={() => { const i = selected; setSelected(null); setEditInvoice(i); }}><Pencil className="h-4 w-4" /> Upraviť</button>
          <button className="btn-secondary" onClick={() => push('PDF stiahnuté – demo')}><Download className="h-4 w-4" /> Stiahnuť PDF</button>
          <button className="btn-primary" onClick={() => { push('Faktúra odoslaná emailom – demo'); setSelected(null); }}><Mail className="h-4 w-4" /> Odoslať emailom</button>
        </>}
      >
        {selected && <InvoicePreview invoice={selected} />}
      </Modal>

      {/* Edit / new invoice modal */}
      <Modal
        open={!!editInvoice}
        onClose={() => setEditInvoice(null)}
        title={editInvoice && INVOICES.some((i) => i.id === editInvoice.id) ? `Upraviť faktúru ${editInvoice.number}` : 'Nová faktúra'}
        description="Upravte údaje faktúry a jej položky. Sumy a DPH sa prepočítajú automaticky."
        size="2xl"
      >
        {editInvoice && <InvoiceEditForm key={editInvoice.id} invoice={editInvoice} onSave={upsertInvoice} onCancel={() => setEditInvoice(null)} />}
      </Modal>
    </div>
  );
}

function InvoiceEditForm({ invoice, onSave, onCancel }: { invoice: Invoice; onSave: (i: Invoice) => void; onCancel: () => void }) {
  const { push } = useToast();
  const [number, setNumber] = useState(invoice.number);
  const [date, setDate] = useState(invoice.date);
  const [dueDate, setDueDate] = useState(invoice.dueDate);
  const [customerName, setCustomerName] = useState(invoice.customerName);
  const [customerAddress, setCustomerAddress] = useState(invoice.customerAddress);
  const [customerVAT, setCustomerVAT] = useState(invoice.customerVAT ?? '');
  const [variableSymbol, setVariableSymbol] = useState(invoice.variableSymbol);
  const [status, setStatus] = useState<InvoiceStatus>(invoice.status);
  const [payment, setPayment] = useState<PaymentMethod>(invoice.payment);
  const [items, setItems] = useState(invoice.items.map((it) => ({ ...it })));

  const setItem = (i: number, patch: Partial<Invoice['items'][number]>) =>
    setItems((arr) => arr.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  const addItem = () => setItems((arr) => [...arr, { name: '', qty: 1, price: 0, vatRate: 20 }]);
  const removeItem = (i: number) => setItems((arr) => (arr.length === 1 ? arr : arr.filter((_, idx) => idx !== i)));

  const total = items.reduce((s, it) => s + it.qty * it.price, 0);
  const vat = items.reduce((s, it) => s + (it.qty * it.price - (it.qty * it.price) / (1 + (it.vatRate || 0) / 100)), 0);

  const save = () => {
    if (!number.trim()) { push('Zadajte číslo faktúry', 'error'); return; }
    const validItems = items.filter((it) => it.name.trim());
    if (validItems.length === 0) { push('Pridajte aspoň jednu položku', 'error'); return; }
    const updated: Invoice = {
      ...invoice,
      number: number.trim(),
      date,
      dueDate,
      customerName: customerName.trim(),
      customerAddress: customerAddress.trim(),
      customerVAT: customerVAT.trim() || undefined,
      variableSymbol: variableSymbol.trim(),
      status,
      payment,
      items: validItems,
      subtotal: total,
      vat,
      total,
    };
    onSave(updated);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div><label className="label">Číslo faktúry</label><input className="input font-mono" value={number} onChange={(e) => setNumber(e.target.value)} /></div>
        <div><label className="label">Dátum vystavenia</label><input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
        <div><label className="label">Splatnosť</label><input className="input" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} /></div>
        <div><label className="label">Variabilný symbol</label><input className="input font-mono" value={variableSymbol} onChange={(e) => setVariableSymbol(e.target.value)} /></div>
        <div>
          <label className="label">Stav</label>
          <select className="input" value={status} onChange={(e) => setStatus(e.target.value as InvoiceStatus)}>
            <option value="Zaplatená">Zaplatená</option><option value="Nezaplatená">Nezaplatená</option><option value="Po splatnosti">Po splatnosti</option><option value="Stornovaná">Stornovaná</option>
          </select>
        </div>
        <div>
          <label className="label">Spôsob platby</label>
          <select className="input" value={payment} onChange={(e) => setPayment(e.target.value as PaymentMethod)}>
            <option value="Kartou">Kartou</option><option value="Prevodom">Prevodom</option><option value="Dobierka">Dobierka</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Odberateľ</label><input className="input" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Meno / firma" /></div>
        <div><label className="label">IČ DPH (voliteľné)</label><input className="input font-mono" value={customerVAT} onChange={(e) => setCustomerVAT(e.target.value)} placeholder="SK..." /></div>
        <div className="md:col-span-2"><label className="label">Fakturačná adresa</label><input className="input" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} placeholder="Ulica, mesto, PSČ" /></div>
      </div>

      {/* Items */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="label mb-0">Položky faktúry</label>
          <button onClick={addItem} className="btn-secondary text-xs py-1"><Plus className="h-3.5 w-3.5" /> Pridať položku</button>
        </div>
        <div className="space-y-2">
          {items.map((it, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-end">
              <div className="col-span-12 sm:col-span-6">
                {i === 0 && <label className="label">Názov</label>}
                <input className="input" value={it.name} onChange={(e) => setItem(i, { name: e.target.value })} placeholder="Položka / služba" />
              </div>
              <div className="col-span-3 sm:col-span-2">
                {i === 0 && <label className="label">Množstvo</label>}
                <input className="input" type="number" min={1} value={it.qty} onChange={(e) => setItem(i, { qty: Math.max(1, parseInt(e.target.value, 10) || 1) })} />
              </div>
              <div className="col-span-4 sm:col-span-2">
                {i === 0 && <label className="label">Cena/ks (€)</label>}
                <input className="input" type="number" step="0.01" value={it.price} onChange={(e) => setItem(i, { price: parseFloat(e.target.value) || 0 })} />
              </div>
              <div className="col-span-3 sm:col-span-1">
                {i === 0 && <label className="label">DPH</label>}
                <select className="input px-1" value={it.vatRate} onChange={(e) => setItem(i, { vatRate: Number(e.target.value) })}>
                  <option value={20}>20%</option><option value={10}>10%</option><option value={0}>0%</option>
                </select>
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center">
                <button onClick={() => removeItem(i)} className="p-2 rounded-fs-sm hover:bg-red-500/10 text-red-500 disabled:opacity-30" disabled={items.length === 1} title="Odstrániť">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-fs bg-ink-50 dark:bg-ink-800/50 p-4 space-y-1.5 max-w-xs ml-auto">
        <div className="flex justify-between text-sm"><span className="text-ink-500 dark:text-ink-300">Základ DPH</span><span className="text-ink-900 dark:text-white">{formatEUR(total - vat)}</span></div>
        <div className="flex justify-between text-sm"><span className="text-ink-500 dark:text-ink-300">DPH</span><span className="text-ink-900 dark:text-white">{formatEUR(vat)}</span></div>
        <div className="flex justify-between text-base font-bold pt-2 border-t border-ink-200 dark:border-ink-700"><span className="text-ink-900 dark:text-white">Spolu</span><span className="text-ink-900 dark:text-white">{formatEUR(total)}</span></div>
      </div>

      <div className="flex justify-end gap-2 pt-3 border-t border-ink-200 dark:border-ink-800">
        <button className="btn-secondary" onClick={onCancel}>Zrušiť</button>
        <button className="btn-primary" onClick={save}><Save className="h-4 w-4" /> Uložiť faktúru</button>
      </div>
    </div>
  );
}

function InvoicePreview({ invoice }: { invoice: typeof INVOICES[number] }) {
  return (
    <div className="bg-white text-ink-900 rounded-fs p-6 border border-ink-200" style={{ colorScheme: 'light' }}>
      {/* Header */}
      <div className="flex items-start justify-between mb-8 pb-6 border-b-2 border-ink-900">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-10 w-10 rounded-fs-sm bg-navy-600 flex items-center justify-center text-white font-black">F</div>
            <span className="text-2xl font-black uppercase">Fight<span className="text-navy-600">shop</span></span>
          </div>
          <p className="text-sm">Fightshop, s.r.o.</p>
          <p className="text-sm">Ivánska cesta 26</p>
          <p className="text-sm">821 04 Bratislava</p>
          <p className="text-sm mt-1 text-ink-500">IČO: 12345678 · DIČ: 2020123456</p>
          <p className="text-sm text-ink-500">IČ DPH: SK2020123456</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wider text-ink-500 mb-1">Faktúra</p>
          <p className="text-2xl font-bold">{invoice.number}</p>
          <Badge tone={statusTones[invoice.status]} className="mt-2">{invoice.status}</Badge>
          <div className="mt-3 text-sm space-y-0.5">
            <p><span className="text-ink-500">Dátum vystavenia:</span> {formatDate(invoice.date)}</p>
            <p><span className="text-ink-500">Splatnosť:</span> {formatDate(invoice.dueDate)}</p>
            <p><span className="text-ink-500">Var. symbol:</span> {invoice.variableSymbol}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-ink-500 mb-1">Dodávateľ</p>
          <p className="font-semibold">Fightshop, s.r.o.</p>
          <p className="text-sm">Ivánska cesta 26</p>
          <p className="text-sm">821 04 Bratislava</p>
          <p className="text-sm text-ink-500">IČO: 12345678</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-ink-500 mb-1">Odberateľ</p>
          <p className="font-semibold">{invoice.customerName}</p>
          <p className="text-sm">{invoice.customerAddress}</p>
        </div>
      </div>

      <table className="w-full text-sm mb-6">
        <thead>
          <tr className="border-b border-ink-300 text-xs uppercase tracking-wide text-ink-500">
            <th className="py-2 text-left">Položka</th>
            <th className="py-2 text-right">Množstvo</th>
            <th className="py-2 text-right">Cena/ks</th>
            <th className="py-2 text-right">DPH</th>
            <th className="py-2 text-right">Spolu</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((it, i) => (
            <tr key={i} className="border-b border-ink-100">
              <td className="py-3">{it.name}</td>
              <td className="py-3 text-right">{it.qty}</td>
              <td className="py-3 text-right">{formatEUR(it.price)}</td>
              <td className="py-3 text-right">{it.vatRate} %</td>
              <td className="py-3 text-right font-semibold">{formatEUR(it.qty * it.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-xs uppercase tracking-wider text-ink-500 mb-2">Platobné údaje</p>
          <p className="text-sm">IBAN: SK00 0000 0000 0000 0000 0000</p>
          <p className="text-sm">SWIFT: ABCDSKBX</p>
          <p className="text-sm">Variabilný symbol: <strong>{invoice.variableSymbol}</strong></p>
          <p className="text-sm">Spôsob platby: {invoice.payment}</p>
          <div className="mt-3 h-20 w-20 bg-ink-100 rounded-fs-sm flex items-center justify-center text-[10px] text-ink-500 border border-dashed border-ink-300">
            QR PAY
          </div>
        </div>
        <div className="text-right space-y-1 min-w-[220px]">
          <div className="flex justify-between text-sm">
            <span className="text-ink-500">Základ DPH 20 %:</span>
            <span>{formatEUR(invoice.subtotal - invoice.vat)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-500">DPH 20 %:</span>
            <span>{formatEUR(invoice.vat)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t border-ink-300">
            <span>Spolu k úhrade:</span>
            <span>{formatEUR(invoice.total)}</span>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-ink-500 pt-4 border-t border-ink-200">
        Ďakujeme za nákup vo Fightshop.sk · info@fightshop.sk · +421 948 196 192
      </div>
    </div>
  );
}
