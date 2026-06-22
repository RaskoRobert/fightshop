import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Printer, Plus, Trash2 } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { ORDERS, SHIPPING_FREE_THRESHOLD } from '../data/orders';
import { CUSTOMERS } from '../data/customers';
import { PRODUCTS } from '../data/products';
import { formatEUR, formatDate } from '../lib/utils';
import { useToast } from '../context/ToastContext';
import type { Order, OrderItem, PaymentMethod, ShippingMethod } from '../types';

const statusTones: Record<string, 'info' | 'warning' | 'purple' | 'success' | 'danger' | 'default'> = {
  'Nová': 'info', 'Spracováva sa': 'warning', 'Pripravená': 'purple', 'Odoslaná': 'purple',
  'Doručená': 'success', 'Stornovaná': 'danger', 'Vrátená': 'default',
};

const paymentTones: Record<string, 'info' | 'warning' | 'purple' | 'default'> = {
  'Kartou': 'info', 'Prevodom': 'purple', 'Dobierka': 'warning',
};

const SHIPPING_METHODS: ShippingMethod[] = ['DPD kuriér', 'Packeta', 'Osobný odber Bratislava'];
const PAYMENT_METHODS: PaymentMethod[] = ['Kartou', 'Prevodom', 'Dobierka'];

function shippingCost(method: ShippingMethod, subtotal: number) {
  if (subtotal >= SHIPPING_FREE_THRESHOLD) return 0;
  if (method === 'Osobný odber Bratislava') return 0;
  if (method === 'Packeta') return 2.99;
  return 4.5;
}

export function Orders() {
  const { push } = useToast();
  const [orders, setOrders] = useState<Order[]>(() => [...ORDERS]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [payment, setPayment] = useState('');
  const [period, setPeriod] = useState('30');
  const [newOpen, setNewOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = orders;
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((o) => o.number.toLowerCase().includes(s) || o.customerName.toLowerCase().includes(s) || o.email.toLowerCase().includes(s));
    }
    if (status) list = list.filter((o) => o.status === status);
    if (payment) list = list.filter((o) => o.payment === payment);
    return list;
  }, [orders, search, status, payment]);

  const totals = useMemo(() => ({
    count: filtered.length,
    revenue: filtered.filter((o) => o.status !== 'Stornovaná').reduce((s, o) => s + o.total, 0),
    pending: filtered.filter((o) => ['Nová', 'Spracováva sa', 'Pripravená'].includes(o.status)).length,
  }), [filtered]);

  const nextNumber = useMemo(() => {
    const max = orders.reduce((m, o) => {
      const n = parseInt(o.number.replace(/\D/g, ''), 10);
      return isNaN(n) ? m : Math.max(m, n);
    }, 1000);
    return `OBJ-${max + 1}`;
  }, [orders]);

  const handleCreate = (order: Order) => {
    // Pridáme aj do zdieľaného zoznamu, aby fungoval detail objednávky.
    ORDERS.unshift(order);
    setOrders((arr) => [order, ...arr]);
    push(`Objednávka ${order.number} vytvorená`);
    setNewOpen(false);
  };

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white uppercase tracking-tight">Objednávky</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">Spravujte všetky objednávky a ich stavy.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => push('Export pripravený – demo')} className="btn-secondary text-sm">Export CSV</button>
          <button onClick={() => setNewOpen(true)} className="btn-primary text-sm">
            <Plus className="h-4 w-4" /> Nová objednávka
          </button>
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
                    <Link to={`/objednavky/${o.id}`} className="font-semibold text-ink-900 dark:text-white hover:text-navy-600 dark:hover:text-navy-300">{o.number}</Link>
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
                  <td className="py-3 px-2 text-right font-semibold text-ink-900 dark:text-white tabular-nums">{formatEUR(o.total)}</td>
                  <td className="py-3 px-4 text-right">
                    <Link to={`/objednavky/${o.id}`} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300 inline-block" title="Zobraziť">
                      <Eye className="h-4 w-4" />
                    </Link>
                    <button onClick={() => push(`Štítok DPD pre ${o.number} – demo`)} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Štítok DPD">
                      <Printer className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <NewOrderModal open={newOpen} onClose={() => setNewOpen(false)} onCreate={handleCreate} nextNumber={nextNumber} />
    </div>
  );
}

type PriceMode = 'original' | 'custom' | 'discount';

interface LineItem {
  productId: string;
  variant: string;
  qty: number;
  /** Spôsob ceny: pôvodná / vlastná (€) / zľava (%). */
  priceMode: PriceMode;
  /** Hodnota pre vlastnú cenu (€/ks) alebo zľavu (%). */
  priceValue: number;
}

const NEW_ITEM: LineItem = { productId: '', variant: '', qty: 1, priceMode: 'original', priceValue: 0 };

/** Výsledná jednotková cena po prípadnej vlastnej cene alebo zľave. */
function effectiveUnitPrice(base: number, mode: PriceMode, value: number) {
  if (mode === 'custom') return value > 0 ? value : base;
  if (mode === 'discount') return Math.max(0, base * (1 - (value || 0) / 100));
  return base;
}

function NewOrderModal({ open, onClose, onCreate, nextNumber }: {
  open: boolean;
  onClose: () => void;
  onCreate: (order: Order) => void;
  nextNumber: string;
}) {
  const { push } = useToast();
  const [customerId, setCustomerId] = useState('');
  const [manualName, setManualName] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [items, setItems] = useState<LineItem[]>([{ ...NEW_ITEM }]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Kartou');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('DPD kuriér');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');

  const customer = CUSTOMERS.find((c) => c.id === customerId);

  const reset = () => {
    setCustomerId('');
    setManualName('');
    setManualEmail('');
    setManualPhone('');
    setItems([{ ...NEW_ITEM }]);
    setPaymentMethod('Kartou');
    setShippingMethod('DPD kuriér');
    setAddress('');
    setNote('');
  };

  const onPickCustomer = (id: string) => {
    setCustomerId(id);
    const c = CUSTOMERS.find((x) => x.id === id);
    if (c) setAddress(c.address);
  };

  const setItem = (idx: number, patch: Partial<LineItem>) =>
    setItems((arr) => arr.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  const addItem = () => setItems((arr) => [...arr, { ...NEW_ITEM }]);
  const removeItem = (idx: number) => setItems((arr) => (arr.length === 1 ? arr : arr.filter((_, i) => i !== idx)));

  const validItems = items.filter((it) => it.productId);
  const subtotal = validItems.reduce((s, it) => {
    const p = PRODUCTS.find((x) => x.id === it.productId);
    if (!p) return s;
    const base = p.salePrice ?? p.price;
    return s + effectiveUnitPrice(base, it.priceMode, it.priceValue) * it.qty;
  }, 0);
  const shipping = shippingCost(shippingMethod, subtotal);
  const total = subtotal + shipping;
  const vat = total > 0 ? (total / 1.2) * 0.2 : 0;

  const create = () => {
    if (validItems.length === 0) { push('Pridajte aspoň jednu položku', 'error'); return; }

    const customerName = customer ? customer.name : (manualName.trim() || 'Neregistrovaný zákazník');
    const email = customer ? customer.email : manualEmail.trim();
    const phone = customer ? customer.phone : manualPhone.trim();
    const fullAddress = address || customer?.address || '';

    const date = new Date().toISOString();
    const orderItems: OrderItem[] = validItems.map((it) => {
      const p = PRODUCTS.find((x) => x.id === it.productId)!;
      return {
        productId: p.id,
        name: p.name,
        variant: it.variant || undefined,
        qty: it.qty,
        price: effectiveUnitPrice(p.salePrice ?? p.price, it.priceMode, it.priceValue),
        imageColor: p.imageColor,
        imageEmoji: p.imageEmoji,
      };
    });

    const order: Order = {
      id: `o-${nextNumber}`,
      number: nextNumber,
      date,
      customerId: customer?.id ?? '',
      customerName,
      email,
      phone,
      items: orderItems,
      subtotal,
      shipping,
      vat,
      total,
      status: 'Nová',
      payment: paymentMethod,
      shippingMethod,
      shippingAddress: fullAddress,
      billingAddress: fullAddress,
      note: note || undefined,
      timeline: [{ status: 'Vytvorená', date }],
    };

    onCreate(order);
    reset();
  };

  return (
    <Modal
      open={open}
      onClose={() => { reset(); onClose(); }}
      title={`Nová objednávka ${nextNumber}`}
      description="Manuálne vytvorenie objednávky priamo z CRM – napr. telefonická alebo predajná objednávka."
      size="2xl"
      footer={
        <>
          <button className="btn-secondary" onClick={() => { reset(); onClose(); }}>Zrušiť</button>
          <button className="btn-primary" onClick={create}>
            <Plus className="h-4 w-4" /> Vytvoriť objednávku
          </button>
        </>
      }
    >
      <div className="space-y-5">
        {/* Customer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Zákazník <span className="text-ink-400 normal-case">(voliteľné)</span></label>
            <select className="input" value={customerId} onChange={(e) => onPickCustomer(e.target.value)}>
              <option value="">— Neregistrovaný zákazník —</option>
              {CUSTOMERS.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.email}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Dodacia adresa</label>
            <input className="input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Ulica, mesto, PSČ" />
          </div>
          {!customerId && (
            <>
              <div className="md:col-span-2 -mb-1">
                <p className="text-xs text-ink-500 dark:text-ink-300">Bez výberu zákazníka môžete zadať údaje ručne (napr. predaj na predajni). Polia sú voliteľné.</p>
              </div>
              <div>
                <label className="label">Meno zákazníka</label>
                <input className="input" value={manualName} onChange={(e) => setManualName(e.target.value)} placeholder="napr. Predaj na predajni" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">E-mail</label>
                  <input className="input" type="email" value={manualEmail} onChange={(e) => setManualEmail(e.target.value)} placeholder="—" />
                </div>
                <div>
                  <label className="label">Telefón</label>
                  <input className="input" value={manualPhone} onChange={(e) => setManualPhone(e.target.value)} placeholder="—" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Items */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label mb-0">Položky objednávky</label>
            <button onClick={addItem} className="btn-secondary text-xs py-1">
              <Plus className="h-3.5 w-3.5" /> Pridať položku
            </button>
          </div>
          <div className="space-y-2">
            {items.map((it, idx) => {
              const p = PRODUCTS.find((x) => x.id === it.productId);
              const base = p ? (p.salePrice ?? p.price) : 0;
              const unit = p ? effectiveUnitPrice(base, it.priceMode, it.priceValue) : 0;
              const adjusted = p && it.priceMode !== 'original' && unit !== base;
              const lineTotal = unit * it.qty;
              return (
                <div key={idx} className="rounded-fs border border-ink-200 dark:border-ink-700 p-2.5 space-y-2">
                  <div className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-12 sm:col-span-6">
                      {idx === 0 && <label className="label">Produkt</label>}
                      <select className="input" value={it.productId} onChange={(e) => setItem(idx, { productId: e.target.value, variant: '' })}>
                        <option value="">Vyberte produkt...</option>
                        {PRODUCTS.map((prod) => <option key={prod.id} value={prod.id}>{prod.name}</option>)}
                      </select>
                    </div>
                    <div className="col-span-5 sm:col-span-3">
                      {idx === 0 && <label className="label">Variant</label>}
                      <select className="input" value={it.variant} onChange={(e) => setItem(idx, { variant: e.target.value })} disabled={!p || p.variants.length === 0}>
                        <option value="">{p && p.variants.length > 0 ? '—' : 'bez variantu'}</option>
                        {p?.variants.map((v) => {
                          const lbl = v.size || v.color || v.sku;
                          return <option key={v.id} value={lbl}>{lbl}</option>;
                        })}
                      </select>
                    </div>
                    <div className="col-span-4 sm:col-span-2">
                      {idx === 0 && <label className="label">Počet</label>}
                      <input className="input" type="number" min={1} value={it.qty} onChange={(e) => setItem(idx, { qty: Math.max(1, parseInt(e.target.value, 10) || 1) })} />
                    </div>
                    <div className="col-span-3 sm:col-span-1 flex items-center">
                      <button onClick={() => removeItem(idx)} className="p-2 rounded-fs-sm hover:bg-red-500/10 text-red-500 disabled:opacity-30" disabled={items.length === 1} title="Odstrániť">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Voliteľná úprava ceny */}
                  {p && (
                    <div className="grid grid-cols-12 gap-2 items-end">
                      <div className="col-span-6 sm:col-span-4">
                        <label className="label">Cena</label>
                        <select
                          className="input"
                          value={it.priceMode}
                          onChange={(e) => setItem(idx, { priceMode: e.target.value as PriceMode, priceValue: 0 })}
                        >
                          <option value="original">Pôvodná cena</option>
                          <option value="custom">Vlastná cena (€/ks)</option>
                          <option value="discount">Zľava (%)</option>
                        </select>
                      </div>
                      {it.priceMode !== 'original' && (
                        <div className="col-span-6 sm:col-span-3">
                          <label className="label">{it.priceMode === 'custom' ? '€ / ks' : 'Zľava %'}</label>
                          <input
                            className="input"
                            type="number"
                            min={0}
                            max={it.priceMode === 'discount' ? 100 : undefined}
                            step={it.priceMode === 'custom' ? '0.01' : '1'}
                            value={it.priceValue || ''}
                            placeholder={it.priceMode === 'custom' ? formatEUR(base) : '0'}
                            onChange={(e) => setItem(idx, { priceValue: Math.max(0, parseFloat(e.target.value) || 0) })}
                          />
                        </div>
                      )}
                      <div className="col-span-12 sm:col-span-5 text-xs text-ink-500 dark:text-ink-300 text-right">
                        {it.qty} ×{' '}
                        {adjusted && <span className="line-through text-ink-400 mr-1">{formatEUR(base)}</span>}
                        <span className={adjusted ? 'text-navy-600 dark:text-navy-300 font-medium' : ''}>{formatEUR(unit)}</span>
                        {it.priceMode === 'discount' && it.priceValue > 0 && <span className="text-emerald-500"> (−{it.priceValue}%)</span>}
                        {' = '}
                        <span className="font-medium text-ink-700 dark:text-ink-200">{formatEUR(lineTotal)}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Shipping & payment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Spôsob dopravy</label>
            <select className="input" value={shippingMethod} onChange={(e) => setShippingMethod(e.target.value as ShippingMethod)}>
              {SHIPPING_METHODS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Spôsob platby</label>
            <select className="input" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}>
              {PAYMENT_METHODS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">Poznámka</label>
            <textarea className="input min-h-[60px]" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Voliteľná poznámka k objednávke..." />
          </div>
        </div>

        {/* Summary */}
        <div className="rounded-fs bg-ink-50 dark:bg-ink-800/50 p-4 space-y-1.5">
          <div className="flex justify-between text-sm">
            <span className="text-ink-500 dark:text-ink-300">Medzisúčet</span>
            <span className="text-ink-900 dark:text-white">{formatEUR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-500 dark:text-ink-300">Doprava {shipping === 0 && subtotal > 0 && <span className="text-emerald-500">(zadarmo)</span>}</span>
            <span className="text-ink-900 dark:text-white">{formatEUR(shipping)}</span>
          </div>
          <div className="flex justify-between text-xs text-ink-400">
            <span>z toho DPH 20 %</span>
            <span>{formatEUR(vat)}</span>
          </div>
          <div className="flex justify-between text-base font-bold pt-2 border-t border-ink-200 dark:border-ink-700">
            <span className="text-ink-900 dark:text-white">Spolu</span>
            <span className="text-ink-900 dark:text-white">{formatEUR(total)}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}
