import type { TeamMember, Permissions, ModuleKey, Role, PermissionKey } from '../types';

export const MODULES: { key: ModuleKey; label: string }[] = [
  { key: 'objednavky', label: 'Objednávky' },
  { key: 'produkty', label: 'Produkty' },
  { key: 'sklad', label: 'Sklad' },
  { key: 'zakaznici', label: 'Zákazníci' },
  { key: 'fakturacia', label: 'Fakturácia' },
  { key: 'statistiky', label: 'Štatistiky' },
  { key: 'marketing', label: 'Marketing' },
  { key: 'tim', label: 'Tím' },
  { key: 'nastavenia', label: 'Nastavenia' },
];

export const PERMISSIONS: { key: PermissionKey; label: string }[] = [
  { key: 'view', label: 'Zobraziť' },
  { key: 'create', label: 'Vytvárať' },
  { key: 'edit', label: 'Upravovať' },
  { key: 'delete', label: 'Mazať' },
  { key: 'export', label: 'Exportovať' },
];

function makePerms(matrix: Partial<Record<ModuleKey, Partial<Record<PermissionKey, boolean>>>>): Permissions {
  const out = {} as Permissions;
  for (const m of MODULES) {
    out[m.key] = { view: false, create: false, edit: false, delete: false, export: false, ...(matrix[m.key] || {}) };
  }
  return out;
}

const ALL = (val = true) => ({ view: val, create: val, edit: val, delete: val, export: val });

export const ROLE_PRESETS: Record<Role, Permissions> = {
  'Administrátor': makePerms(Object.fromEntries(MODULES.map((m) => [m.key, ALL()])) as never),
  'Manažér': makePerms({
    objednavky: ALL(), produkty: ALL(), sklad: ALL(), zakaznici: ALL(),
    fakturacia: { view: true, create: true, edit: true, export: true, delete: false },
    statistiky: { view: true, export: true, create: false, edit: false, delete: false },
    marketing: ALL(), tim: { view: true, create: false, edit: false, delete: false, export: false },
    nastavenia: { view: true, create: false, edit: false, delete: false, export: false },
  }),
  'Skladník': makePerms({
    objednavky: { view: true, create: false, edit: true, delete: false, export: false },
    produkty: { view: true, create: false, edit: true, delete: false, export: false },
    sklad: ALL(),
    zakaznici: { view: true, create: false, edit: false, delete: false, export: false },
  }),
  'Účtovník': makePerms({
    objednavky: { view: true, create: false, edit: false, delete: false, export: true },
    fakturacia: ALL(),
    statistiky: { view: true, export: true, create: false, edit: false, delete: false },
    zakaznici: { view: true, create: false, edit: false, delete: false, export: true },
  }),
  'Podpora/Operátor': makePerms({
    objednavky: { view: true, create: true, edit: true, delete: false, export: false },
    zakaznici: { view: true, create: true, edit: true, delete: false, export: false },
    produkty: { view: true, create: false, edit: false, delete: false, export: false },
  }),
  'Marketing': makePerms({
    produkty: { view: true, create: false, edit: true, delete: false, export: false },
    marketing: ALL(),
    statistiky: { view: true, export: true, create: false, edit: false, delete: false },
    zakaznici: { view: true, create: false, edit: false, delete: false, export: true },
  }),
};

export const TEAM: TeamMember[] = [
  { id: 't-1', name: 'Martin Krajči', email: 'admin@fightshop.sk', phone: '+421 905 123 456', role: 'Administrátor', status: 'Aktívny', lastLogin: '2026-05-28T08:14:00', avatarColor: '#D32D2A' },
  { id: 't-2', name: 'Lucia Bieliková', email: 'lucia.bielikova@fightshop.sk', phone: '+421 905 234 567', role: 'Manažér', status: 'Aktívny', lastLogin: '2026-05-27T18:42:00', avatarColor: '#173A6B' },
  { id: 't-3', name: 'Jakub Šimák', email: 'jakub.simak@fightshop.sk', phone: '+421 911 345 678', role: 'Skladník', status: 'Aktívny', lastLogin: '2026-05-28T06:30:00', avatarColor: '#0a8f4a' },
  { id: 't-4', name: 'Eva Repková', email: 'eva.repkova@fightshop.sk', phone: '+421 949 456 789', role: 'Účtovník', status: 'Aktívny', lastLogin: '2026-05-27T15:11:00', avatarColor: '#8f4a0a' },
  { id: 't-5', name: 'Patrik Mikuš', email: 'patrik.mikus@fightshop.sk', phone: '+421 903 567 891', role: 'Podpora/Operátor', status: 'Aktívny', lastLogin: '2026-05-28T09:02:00', avatarColor: '#5a0a8f' },
  { id: 't-6', name: 'Nina Petríková', email: 'nina.petrikova@fightshop.sk', role: 'Marketing', status: 'Pozvaný', lastLogin: '—', avatarColor: '#8f5a0a' },
];

for (const m of TEAM) {
  m.permissions = ROLE_PRESETS[m.role];
}
