import type { Customer } from '../types';

const COLORS = ['#D32D2A', '#173A6B', '#0a8f4a', '#8f4a0a', '#5a0a8f', '#8f5a0a', '#0a8f8f', '#8f0a5a'];

const SEEDS: Omit<Customer, 'id' | 'avatarColor'>[] = [
  { name: 'Lukáš Polák', email: 'lukas.polak@gmail.com', phone: '+421 905 234 567', city: 'Bratislava', address: 'Štúrova 12, 811 02 Bratislava', ordersCount: 14, ltv: 1240, avgOrder: 88.57, lastOrder: '2026-05-22', segment: 'VIP', registeredAt: '2024-03-12', tags: ['MMA', 'Stáli zákazníci'], note: 'Preferuje DPD kuriéra. Vždy kupuje rukavice Fairtex.' },
  { name: 'Adam Kováč', email: 'adam.k@protonmail.com', phone: '+421 911 345 678', city: 'Košice', address: 'Hlavná 5, 040 01 Košice', ordersCount: 8, ltv: 612, avgOrder: 76.5, lastOrder: '2026-05-18', segment: 'VIP', registeredAt: '2024-07-05', tags: ['Box'] },
  { name: 'Peter Horváth', email: 'peter.horvath@centrum.sk', phone: '+421 949 456 789', city: 'Žilina', address: 'Národná 22, 010 01 Žilina', ordersCount: 5, ltv: 348, avgOrder: 69.6, lastOrder: '2026-05-25', segment: 'Vracajúci sa', registeredAt: '2025-01-18', tags: ['BJJ'] },
  { name: 'Martin Novák', email: 'martin.novak@gmail.com', phone: '+421 903 567 891', city: 'Nitra', address: 'Štefánikova 18, 949 01 Nitra', ordersCount: 4, ltv: 268, avgOrder: 67, lastOrder: '2026-05-15', segment: 'Vracajúci sa', registeredAt: '2025-04-22', tags: ['Muay Thai'] },
  { name: 'Tomáš Varga', email: 'tomas.varga@outlook.com', phone: '+421 944 678 912', city: 'Trnava', address: 'Hlavná 3, 917 01 Trnava', ordersCount: 1, ltv: 89, avgOrder: 89, lastOrder: '2026-05-26', segment: 'Nový', registeredAt: '2026-05-26', tags: [] },
  { name: 'Jana Krajčová', email: 'jana.krajcova@gmail.com', phone: '+421 905 789 123', city: 'Bratislava', address: 'Račianska 45, 831 02 Bratislava', ordersCount: 9, ltv: 768, avgOrder: 85.33, lastOrder: '2026-05-20', segment: 'VIP', registeredAt: '2024-09-14', tags: ['Octagon', 'Stáli zákazníci'] },
  { name: 'Pavol Šimko', email: 'pavol.simko@zoznam.sk', phone: '+421 911 891 234', city: 'Banská Bystrica', address: 'Námestie Slobody 2, 974 01 Banská Bystrica', ordersCount: 3, ltv: 198, avgOrder: 66, lastOrder: '2026-05-12', segment: 'Vracajúci sa', registeredAt: '2025-08-03', tags: ['Karate'] },
  { name: 'Eva Tomková', email: 'eva.tomkova@gmail.com', phone: '+421 949 912 345', city: 'Prešov', address: 'Hlavná 60, 080 01 Prešov', ordersCount: 6, ltv: 432, avgOrder: 72, lastOrder: '2026-05-08', segment: 'VIP', registeredAt: '2024-11-20', tags: ['Fitness'] },
  { name: 'Michal Bobula', email: 'michal.bobula@gmail.com', phone: '+421 903 023 456', city: 'Trenčín', address: 'Mierové námestie 14, 911 01 Trenčín', ordersCount: 2, ltv: 134, avgOrder: 67, lastOrder: '2026-05-05', segment: 'Vracajúci sa', registeredAt: '2025-11-14', tags: ['Box', 'BJJ'] },
  { name: 'Roman Kollár', email: 'roman.kollar@email.cz', phone: '+420 605 134 789', city: 'Praha', address: 'Václavské nám. 25, 110 00 Praha', ordersCount: 1, ltv: 124, avgOrder: 124, lastOrder: '2026-05-27', segment: 'Nový', registeredAt: '2026-05-27', tags: ['CZ'] },
  { name: 'Andrej Žila', email: 'andrej.zila@gmail.com', phone: '+421 944 245 678', city: 'Martin', address: 'M. R. Štefánika 11, 036 01 Martin', ordersCount: 7, ltv: 520, avgOrder: 74.29, lastOrder: '2026-05-21', segment: 'VIP', registeredAt: '2024-12-01', tags: ['MMA'] },
  { name: 'Veronika Bíla', email: 'veronika.bila@gmail.com', phone: '+421 905 356 789', city: 'Bratislava', address: 'Pribinova 8, 811 09 Bratislava', ordersCount: 3, ltv: 184, avgOrder: 61.33, lastOrder: '2026-05-19', segment: 'Vracajúci sa', registeredAt: '2025-09-12', tags: ['Fitness'] },
  { name: 'Filip Lukáč', email: 'filip.lukac@gmail.com', phone: '+421 911 467 890', city: 'Poprad', address: 'Námestie Sv. Egídia 88, 058 01 Poprad', ordersCount: 1, ltv: 49, avgOrder: 49, lastOrder: '2026-05-24', segment: 'Nový', registeredAt: '2026-05-24', tags: [] },
  { name: 'Dominik Pekár', email: 'dominik.pekar@gmail.com', phone: '+421 949 578 901', city: 'Brno', address: 'Masarykova 12, 602 00 Brno', ordersCount: 4, ltv: 312, avgOrder: 78, lastOrder: '2026-05-11', segment: 'Vracajúci sa', registeredAt: '2025-05-30', tags: ['CZ', 'Muay Thai'] },
  { name: 'Simona Dvořáková', email: 'simona.dvorakova@gmail.com', phone: '+421 903 689 012', city: 'Bratislava', address: 'Dvořákovo nábrežie 4, 811 02 Bratislava', ordersCount: 2, ltv: 96, avgOrder: 48, lastOrder: '2026-05-09', segment: 'Vracajúci sa', registeredAt: '2025-12-08', tags: ['Octagon'] },
];

export const CUSTOMERS: Customer[] = SEEDS.map((c, idx) => ({
  ...c,
  id: `c-${idx + 1}`,
  avatarColor: COLORS[idx % COLORS.length],
}));
