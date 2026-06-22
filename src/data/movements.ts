import type { StockMovement, Coupon, Notification } from '../types';

export const STOCK_MOVEMENTS: StockMovement[] = [
  { id: 'm-1', date: '2026-05-28T07:42:00', productName: 'Boxerské rukavice – Fairtex BGV1', variant: '14oz', type: 'Príjem', qty: 12, user: 'Jakub Šimák', note: 'Dodávka od Fairtex SK', warehouse: 'Bratislava' },
  { id: 'm-2', date: '2026-05-28T06:14:00', productName: 'Tričko – Octagon – Bare Knuckle', variant: 'L / čierne', type: 'Výdaj', qty: -2, user: 'Jakub Šimák', note: 'OBJ-1042', warehouse: 'Bratislava' },
  { id: 'm-3', date: '2026-05-27T17:21:00', productName: 'Bandáže – Octagon – 4,5m', variant: 'červené', type: 'Príjem', qty: 50, user: 'Jakub Šimák', warehouse: 'Trnava' },
  { id: 'm-11', date: '2026-05-27T13:05:00', productName: 'Boxerské rukavice – Octagon – Pro', variant: '12oz / čierne', type: 'Presun', qty: 6, user: 'Patrik Mikuš', note: 'Vyrovnanie zásob predajne', warehouse: 'Externý', warehouseTo: 'Bratislava' },
  { id: 'm-4', date: '2026-05-27T11:08:00', productName: 'Chrániče holení – Octagon – Pro', variant: 'L / červené', type: 'Výdaj', qty: -1, user: 'Patrik Mikuš', note: 'OBJ-1041', warehouse: 'Bratislava' },
  { id: 'm-5', date: '2026-05-26T15:42:00', productName: 'Mikina – Public Enemy – Hood', variant: 'XL / čierna', type: 'Korekcia', qty: -1, user: 'Lucia Bieliková', note: 'Poškodený kus', warehouse: 'Trnava' },
  { id: 'm-6', date: '2026-05-26T09:55:00', productName: 'Ruksak – Octagon – Zuby', type: 'Výdaj', qty: -1, user: 'Jakub Šimák', note: 'OBJ-1040', warehouse: 'Bratislava' },
  { id: 'm-12', date: '2026-05-26T08:30:00', productName: 'Muay Thai trenky – Yokkao – Carbon', variant: 'L', type: 'Presun', qty: 4, user: 'Jakub Šimák', note: 'Doplnenie kamennej predajne', warehouse: 'Trnava', warehouseTo: 'Bratislava' },
  { id: 'm-7', date: '2026-05-25T16:20:00', productName: 'Boxerské rukavice – Octagon – Pro', variant: '12oz / čierne', type: 'Príjem', qty: 8, user: 'Jakub Šimák', warehouse: 'Externý' },
  { id: 'm-8', date: '2026-05-24T11:18:00', productName: 'Rashguard – Hayabusa – Geo', variant: 'M', type: 'Vrátenie', qty: 1, user: 'Patrik Mikuš', note: 'OBJ-1027 – vrátené', warehouse: 'Bratislava' },
  { id: 'm-9', date: '2026-05-23T13:30:00', productName: 'Muay Thai trenky – Yokkao – Carbon', variant: 'L', type: 'Príjem', qty: 6, user: 'Jakub Šimák', warehouse: 'Trnava' },
  { id: 'm-10', date: '2026-05-22T10:14:00', productName: 'Chránič na zuby – Safejawz – Marvel', variant: 'Deadpool', type: 'Výdaj', qty: -4, user: 'Jakub Šimák', note: 'OBJ-1031', warehouse: 'Bratislava' },
];

export const COUPONS: Coupon[] = [
  { id: 'co-1', code: 'LETO15', discount: 15, type: '%', validFrom: '2026-05-01', validTo: '2026-08-31', uses: 47, maxUses: 500, status: 'Aktívny' },
  { id: 'co-2', code: 'OCTAGON10', discount: 10, type: '%', validFrom: '2026-04-15', validTo: '2026-06-30', uses: 124, maxUses: 1000, status: 'Aktívny' },
  { id: 'co-3', code: 'WELCOME5', discount: 5, type: '€', validFrom: '2026-01-01', validTo: '2026-12-31', uses: 312, maxUses: 5000, status: 'Aktívny' },
  { id: 'co-4', code: 'BJJ20', discount: 20, type: '%', validFrom: '2026-03-01', validTo: '2026-05-15', uses: 89, maxUses: 200, status: 'Vypršaný' },
  { id: 'co-5', code: 'FIGHTNIGHT', discount: 25, type: '€', validFrom: '2026-02-01', validTo: '2026-12-31', uses: 100, maxUses: 100, status: 'Vyčerpaný' },
];

export const NOTIFICATIONS: Notification[] = [
  { id: 'n-1', type: 'order', title: 'Nová objednávka #OBJ-1042', description: 'Lukáš Polák · 169,00 €', time: 'pred 14 min', unread: true },
  { id: 'n-2', type: 'stock', title: 'Nízky stav skladu', description: 'Boxerské rukavice Fairtex BGV1 – ostáva 14 ks', time: 'pred 1 h', unread: true },
  { id: 'n-3', type: 'invoice', title: 'Faktúra zaplatená', description: 'FA2026-0045 · 168,50 €', time: 'pred 3 h', unread: true },
  { id: 'n-4', type: 'stock', title: 'Vypredaný produkt', description: 'Twins Special SGL10 – chrániče holení', time: 'pred 5 h', unread: false },
  { id: 'n-5', type: 'customer', title: 'Nová registrácia', description: 'Tomáš Varga sa zaregistroval', time: 'pred 1 d', unread: false },
];
