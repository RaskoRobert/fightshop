import type { Invoice, InvoiceStatus } from '../types';
import { ORDERS } from './orders';
import { CUSTOMERS } from './customers';

export const INVOICES: Invoice[] = ORDERS.filter((o) => o.invoiceId).map((o, idx) => {
  const customer = CUSTOMERS.find((c) => c.id === o.customerId)!;
  const orderDate = new Date(o.date);
  const dueDate = new Date(orderDate.getTime() + 14 * 24 * 3600 * 1000);
  let status: InvoiceStatus = 'Zaplatená';
  if (o.status === 'Stornovaná') status = 'Stornovaná';
  else if (o.payment === 'Dobierka' && o.status === 'Odoslaná') status = 'Nezaplatená';
  else if (idx === 1 || idx === 4) status = 'Nezaplatená';
  else if (idx === 7) status = 'Po splatnosti';

  const items = o.items.map((it) => ({
    name: `${it.name}${it.variant ? ` (${it.variant})` : ''}`,
    qty: it.qty,
    price: it.price,
    vatRate: 20,
  }));
  if (o.shipping > 0) {
    items.push({ name: `Doprava – ${o.shippingMethod}`, qty: 1, price: o.shipping, vatRate: 20 });
  }
  return {
    id: o.invoiceId!,
    number: `FA2026-${String(42 + idx).padStart(4, '0')}`,
    date: o.date.slice(0, 10),
    dueDate: dueDate.toISOString().slice(0, 10),
    customerId: customer.id,
    customerName: customer.name,
    customerAddress: customer.address,
    orderId: o.id,
    items,
    subtotal: o.subtotal + o.shipping,
    vat: o.vat,
    total: o.total,
    status,
    payment: o.payment,
    variableSymbol: o.number.replace('OBJ-', ''),
  };
});
