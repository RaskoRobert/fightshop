import type { WarehouseId, WarehouseInfo, WarehouseStock } from '../types';

/** Tri sklady Fightshop.sk – Bratislava, Trnava a externý sklad. */
export const WAREHOUSES: WarehouseInfo[] = [
  { id: 'bratislava', name: 'Sklad Bratislava', short: 'Bratislava', city: 'Bratislava', address: 'Ivánska cesta 26, 821 04 Bratislava' },
  { id: 'trnava', name: 'Sklad Trnava', short: 'Trnava', city: 'Trnava', address: 'Priemyselná 12, 917 01 Trnava' },
  { id: 'externy', name: 'Externý sklad', short: 'Externý', city: 'Senec', address: 'Logistické centrum Senec, 903 01 Senec' },
];

export const WAREHOUSE_IDS: WarehouseId[] = WAREHOUSES.map((w) => w.id);

export const WAREHOUSE_MAP: Record<WarehouseId, WarehouseInfo> = Object.fromEntries(
  WAREHOUSES.map((w) => [w.id, w]),
) as Record<WarehouseId, WarehouseInfo>;

/**
 * Deterministicky rozdelí celkový počet kusov medzi tri sklady tak,
 * aby súčet vždy presne sedel s celkovým stavom. Pomery sa mierne líšia
 * podľa indexu, aby dáta pôsobili realisticky.
 */
export function splitStock(total: number, idx: number): WarehouseStock {
  if (total <= 0) return { bratislava: 0, trnava: 0, externy: 0 };
  const baRatio = idx % 3 === 0 ? 0.55 : idx % 3 === 1 ? 0.45 : 0.5;
  const ttRatio = idx % 2 === 0 ? 0.3 : 0.35;
  const bratislava = Math.round(total * baRatio);
  const trnava = Math.min(total - bratislava, Math.round(total * ttRatio));
  const externy = Math.max(0, total - bratislava - trnava);
  return { bratislava, trnava, externy };
}

export function sumWarehouseStock(ws: WarehouseStock): number {
  return ws.bratislava + ws.trnava + ws.externy;
}
