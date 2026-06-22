import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Printer, FileText, X, Truck, MapPin, Phone, Mail, User, CreditCard, Check } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { ProductImage } from '../components/ui/ProductImage';
import { ORDERS, SHIPPING_FREE_THRESHOLD } from '../data/orders';
import { INVOICES } from '../data/invoices';
import { formatEUR, formatDate, formatDateTime, cn } from '../lib/utils';
import { useToast } from '../context/ToastContext';
import type { OrderStatus } from '../types';

const statusTones: Record<string, 'info' | 'warning' | 'purple' | 'success' | 'danger' | 'default'> = {
  'Nová': 'info', 'Spracováva sa': 'warning', 'Pripravená': 'purple', 'Odoslaná': 'purple',
  'Doručená': 'success', 'Stornovaná': 'danger', 'Vrátená': 'default',
};

const FLOW: OrderStatus[] = ['Nová', 'Spracováva sa', 'Pripravená', 'Odoslaná', 'Doručená'];

export function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { push } = useToast();
  const order = ORDERS.find((o) => o.id === id);
  const invoice = order ? INVOICES.find((i) => i.id === order.invoiceId) : undefined;
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>(order?.status || 'Nová');

  if (!order) {
    return (
      <div className="text-center py-16">
        <p className="text-ink-500">Objednávka neexistuje.</p>
        <Link to="/objednavky" className="text-navy-600 hover:text-navy-700 dark:text-navy-300 mt-2 inline-block">Späť na objednávky</Link>
      </div>
    );
  }

  const currentIdx = FLOW.indexOf(currentStatus);
  const isCancelled = currentStatus === 'Stornovaná' || currentStatus === 'Vrátená';

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <button onClick={() => navigate(-1)} className="text-sm text-ink-500 dark:text-ink-300 hover:text-navy-600 dark:hover:text-navy-300 inline-flex items-center gap-1 mb-2">
          <ChevronLeft className="h-4 w-4" /> Späť na objednávky
        </button>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">{order.number}</h1>
              <Badge tone={statusTones[currentStatus] || 'default'}>{currentStatus}</Badge>
            </div>
            <p className="text-sm text-ink-500 dark:text-ink-300">Vytvorená {formatDateTime(order.date)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => push('Štítok DPD vytlačený – demo')} className="btn-secondary text-sm"><Printer className="h-4 w-4" /> Tlačiť štítok DPD</button>
            <button onClick={() => push('Faktúra otvorená – demo')} className="btn-secondary text-sm"><FileText className="h-4 w-4" /> Faktúra</button>
            <button onClick={() => { setCurrentStatus('Stornovaná'); push('Objednávka stornovaná'); }} className="btn-danger text-sm"><X className="h-4 w-4" /> Stornovať</button>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="card p-5">
        <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-4">Stav objednávky</h3>
        {isCancelled ? (
          <div className="bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 rounded-fs p-4 text-sm">
            Objednávka bola {currentStatus.toLowerCase()}. {order.note && <span className="font-medium">{order.note}</span>}
          </div>
        ) : (
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {FLOW.map((st, i) => {
              const reached = i <= currentIdx;
              const isCurrent = i === currentIdx;
              return (
                <div key={st} className="flex items-center gap-2 shrink-0">
                  <div className="flex flex-col items-center">
                    <div className={cn('h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors',
                      reached ? 'bg-navy-600 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-400',
                      isCurrent && 'ring-4 ring-navy-600/20',
                    )}>
                      {reached ? <Check className="h-4 w-4" /> : i + 1}
                    </div>
                    <p className={cn('text-xs mt-1.5 font-medium whitespace-nowrap', reached ? 'text-ink-900 dark:text-white' : 'text-ink-400')}>{st}</p>
                  </div>
                  {i < FLOW.length - 1 && (
                    <div className={cn('h-0.5 w-12 mb-5', i < currentIdx ? 'bg-navy-600' : 'bg-ink-200 dark:bg-ink-700')} />
                  )}
                </div>
              );
            })}
          </div>
        )}
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <span className="text-xs text-ink-500 dark:text-ink-300">Zmeniť stav:</span>
          {FLOW.map((s) => (
            <button
              key={s}
              onClick={() => { setCurrentStatus(s); push(`Stav zmenený na "${s}"`); }}
              className={cn('px-2.5 py-1 rounded-fs-sm text-xs font-medium',
                currentStatus === s ? 'bg-navy-600 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-700 dark:text-ink-200 hover:bg-ink-200 dark:hover:bg-ink-700',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Items */}
        <div className="card p-5 lg:col-span-2">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-4">Položky objednávky</h3>
          <div className="space-y-3">
            {order.items.map((it, i) => (
              <div key={i} className="flex items-center gap-3 pb-3 border-b border-ink-100 dark:border-ink-800/50 last:border-0 last:pb-0">
                <ProductImage color={it.imageColor} emoji={it.imageEmoji} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-ink-900 dark:text-white">{it.name}</p>
                  {it.variant && <p className="text-xs text-ink-500 dark:text-ink-300">Variant: {it.variant}</p>}
                </div>
                <div className="text-sm text-ink-500 dark:text-ink-300 tabular-nums">{it.qty} × {formatEUR(it.price)}</div>
                <div className="font-semibold text-ink-900 dark:text-white w-24 text-right tabular-nums">{formatEUR(it.price * it.qty)}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-ink-200 dark:border-ink-800 space-y-2 text-sm">
            <div className="flex justify-between text-ink-700 dark:text-ink-200">
              <span>Medzisúčet</span><span>{formatEUR(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-700 dark:text-ink-200">
              <span>Doprava ({order.shippingMethod})</span>
              <span>{order.shipping === 0 ? <span className="text-emerald-500 font-medium">Zadarmo</span> : formatEUR(order.shipping)}</span>
            </div>
            {order.subtotal >= SHIPPING_FREE_THRESHOLD && order.shipping === 0 && (
              <div className="text-xs text-emerald-500">✓ Doprava zadarmo nad {formatEUR(SHIPPING_FREE_THRESHOLD)}</div>
            )}
            <div className="flex justify-between text-ink-500 dark:text-ink-300 text-xs">
              <span>z toho DPH 20 %</span><span>{formatEUR(order.vat)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-ink-900 dark:text-white pt-2 border-t border-ink-200 dark:border-ink-800">
              <span>Spolu</span><span>{formatEUR(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Customer & shipping */}
        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-3 flex items-center gap-2">
              <User className="h-4 w-4 text-ink-500" /> Zákazník
            </h3>
            <p className="font-medium text-ink-900 dark:text-white">{order.customerName}</p>
            <div className="mt-2 space-y-1 text-sm text-ink-700 dark:text-ink-200">
              <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-ink-400" /> {order.email}</p>
              <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-ink-400" /> {order.phone}</p>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-3 flex items-center gap-2">
              <Truck className="h-4 w-4 text-ink-500" /> Doprava & platba
            </h3>
            <div className="space-y-2 text-sm">
              <p className="text-ink-700 dark:text-ink-200"><MapPin className="h-3.5 w-3.5 inline mr-1 text-ink-400" /> {order.shippingAddress}</p>
              <p className="text-ink-500 dark:text-ink-300"><Truck className="h-3.5 w-3.5 inline mr-1" /> {order.shippingMethod}</p>
              <p className="text-ink-500 dark:text-ink-300"><CreditCard className="h-3.5 w-3.5 inline mr-1" /> {order.payment}</p>
            </div>
          </div>

          {invoice && (
            <div className="card p-5">
              <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-2 flex items-center gap-2">
                <FileText className="h-4 w-4 text-ink-500" /> Faktúra
              </h3>
              <p className="text-sm text-ink-700 dark:text-ink-200 mb-1">Vygenerovaná automaticky</p>
              <Link to={`/fakturacia`} className="font-semibold text-navy-600 hover:text-navy-700 dark:text-navy-300">{invoice.number}</Link>
              <p className="text-xs text-ink-500 dark:text-ink-300 mt-1">Splatnosť: {formatDate(invoice.dueDate)}</p>
            </div>
          )}

          {order.note && (
            <div className="card p-5">
              <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-2">Poznámka</h3>
              <p className="text-sm text-ink-700 dark:text-ink-200">{order.note}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
