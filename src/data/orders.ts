import type { Order, OrderItem, OrderStatus, PaymentMethod, ShippingMethod } from '../types';
import { CUSTOMERS } from './customers';
import { PRODUCTS } from './products';

interface Seed {
  number: string;
  date: string;
  customerIdx: number;
  itemRefs: { productIdx: number; qty: number; variant?: string }[];
  status: OrderStatus;
  payment: PaymentMethod;
  shippingMethod: ShippingMethod;
  note?: string;
}

const SEEDS: Seed[] = [
  { number: 'OBJ-1042', date: '2026-05-27T14:22:00', customerIdx: 0, itemRefs: [{ productIdx: 28, qty: 1, variant: '14oz' }, { productIdx: 45, qty: 2 }], status: 'Spracováva sa', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1041', date: '2026-05-27T11:18:00', customerIdx: 4, itemRefs: [{ productIdx: 5, qty: 1, variant: 'L' }], status: 'Nová', payment: 'Dobierka', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1040', date: '2026-05-26T19:54:00', customerIdx: 9, itemRefs: [{ productIdx: 41, qty: 1, variant: 'L' }, { productIdx: 18, qty: 1, variant: 'M' }], status: 'Pripravená', payment: 'Prevodom', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1039', date: '2026-05-26T15:30:00', customerIdx: 12, itemRefs: [{ productIdx: 49, qty: 1 }], status: 'Odoslaná', payment: 'Kartou', shippingMethod: 'Packeta' },
  { number: 'OBJ-1038', date: '2026-05-26T09:12:00', customerIdx: 5, itemRefs: [{ productIdx: 9, qty: 1, variant: 'M' }, { productIdx: 13, qty: 1, variant: 'L' }, { productIdx: 14, qty: 1 }], status: 'Odoslaná', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1037', date: '2026-05-25T17:48:00', customerIdx: 2, itemRefs: [{ productIdx: 35, qty: 1, variant: 'A2' }], status: 'Doručená', payment: 'Prevodom', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1036', date: '2026-05-25T13:14:00', customerIdx: 10, itemRefs: [{ productIdx: 27, qty: 1, variant: '12oz' }, { productIdx: 50, qty: 2 }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1035', date: '2026-05-24T20:22:00', customerIdx: 0, itemRefs: [{ productIdx: 7, qty: 1, variant: 'XL' }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'Osobný odber Bratislava', note: 'Vyzdvihne v sobotu' },
  { number: 'OBJ-1034', date: '2026-05-24T11:05:00', customerIdx: 7, itemRefs: [{ productIdx: 22, qty: 1, variant: 'M' }], status: 'Doručená', payment: 'Dobierka', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1033', date: '2026-05-23T16:42:00', customerIdx: 1, itemRefs: [{ productIdx: 41, qty: 1, variant: 'XL' }, { productIdx: 36, qty: 1, variant: 'L' }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1032', date: '2026-05-23T10:18:00', customerIdx: 13, itemRefs: [{ productIdx: 6, qty: 2, variant: 'L' }], status: 'Stornovaná', payment: 'Prevodom', shippingMethod: 'DPD kuriér', note: 'Zákazník zrušil – našiel inde' },
  { number: 'OBJ-1031', date: '2026-05-22T19:11:00', customerIdx: 0, itemRefs: [{ productIdx: 26, qty: 1, variant: '10oz' }, { productIdx: 48, qty: 4 }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1030', date: '2026-05-22T08:33:00', customerIdx: 11, itemRefs: [{ productIdx: 16, qty: 1, variant: 'M' }, { productIdx: 19, qty: 1, variant: 'S' }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1029', date: '2026-05-21T15:47:00', customerIdx: 10, itemRefs: [{ productIdx: 39, qty: 1, variant: 'L' }, { productIdx: 47, qty: 1 }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1028', date: '2026-05-20T12:24:00', customerIdx: 5, itemRefs: [{ productIdx: 17, qty: 1, variant: 'M' }, { productIdx: 4, qty: 2, variant: 'L' }], status: 'Doručená', payment: 'Prevodom', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1027', date: '2026-05-19T11:08:00', customerIdx: 11, itemRefs: [{ productIdx: 32, qty: 1, variant: 'M' }], status: 'Vrátená', payment: 'Kartou', shippingMethod: 'DPD kuriér', note: 'Vrátené – nesprávna veľkosť' },
  { number: 'OBJ-1026', date: '2026-05-18T14:55:00', customerIdx: 1, itemRefs: [{ productIdx: 38, qty: 1, variant: 'S' }, { productIdx: 50, qty: 3 }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1025', date: '2026-05-15T17:30:00', customerIdx: 3, itemRefs: [{ productIdx: 40, qty: 1, variant: 'L' }, { productIdx: 47, qty: 1 }], status: 'Doručená', payment: 'Dobierka', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1024', date: '2026-05-12T09:20:00', customerIdx: 6, itemRefs: [{ productIdx: 37, qty: 1, variant: 'M' }], status: 'Doručená', payment: 'Prevodom', shippingMethod: 'DPD kuriér' },
  { number: 'OBJ-1023', date: '2026-05-11T16:14:00', customerIdx: 13, itemRefs: [{ productIdx: 36, qty: 1, variant: 'M' }, { productIdx: 44, qty: 1, variant: 'M' }], status: 'Doručená', payment: 'Kartou', shippingMethod: 'DPD kuriér' },
];

export const SHIPPING_FREE_THRESHOLD = 150;

export const ORDERS: Order[] = SEEDS.map((s, idx) => {
  const customer = CUSTOMERS[s.customerIdx];
  const items: OrderItem[] = s.itemRefs.map((r) => {
    const p = PRODUCTS[r.productIdx];
    return {
      productId: p.id,
      name: p.name,
      variant: r.variant,
      qty: r.qty,
      price: p.price,
      imageColor: p.imageColor,
      imageEmoji: p.imageEmoji,
    };
  });
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const shipping = subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : s.shippingMethod === 'Osobný odber Bratislava' ? 0 : s.shippingMethod === 'Packeta' ? 2.99 : 4.5;
  const total = subtotal + shipping;
  const vat = (total / 1.2) * 0.2;

  const timeline: Order['timeline'] = [{ status: 'Vytvorená', date: s.date }];
  const flow: OrderStatus[] = ['Nová', 'Spracováva sa', 'Pripravená', 'Odoslaná', 'Doručená'];
  const cur = flow.indexOf(s.status);
  if (s.status === 'Stornovaná' || s.status === 'Vrátená') {
    timeline.push({ status: 'Spracováva sa', date: new Date(new Date(s.date).getTime() + 2 * 3600 * 1000).toISOString() });
    timeline.push({ status: s.status, date: new Date(new Date(s.date).getTime() + 26 * 3600 * 1000).toISOString() });
  } else if (cur >= 0) {
    for (let i = 0; i <= cur; i++) {
      timeline.push({ status: flow[i], date: new Date(new Date(s.date).getTime() + (i + 1) * 6 * 3600 * 1000).toISOString() });
    }
  }

  const hasInvoice = ['Odoslaná', 'Doručená', 'Pripravená'].includes(s.status);

  return {
    id: `o-${idx + 1}`,
    number: s.number,
    date: s.date,
    customerId: customer.id,
    customerName: customer.name,
    email: customer.email,
    phone: customer.phone,
    items,
    subtotal,
    shipping,
    vat,
    total,
    status: s.status,
    payment: s.payment,
    shippingMethod: s.shippingMethod,
    shippingAddress: customer.address,
    billingAddress: customer.address,
    note: s.note,
    invoiceId: hasInvoice ? `i-${idx + 1}` : undefined,
    timeline,
  };
});
