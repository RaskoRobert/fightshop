import type { ActivityLog } from '../types';

/**
 * Audit log — záznam aktivity všetkých používateľov CRM.
 * Demo dáta; v ostrej prevádzke by sa zapisoval každý úkon (kto, čo, kedy, odkiaľ).
 * Viditeľné iba pre rolu „Administrátor".
 */
export const ACTIVITY_LOG: ActivityLog[] = [
  { id: 'a-1', user: 'Martin Krajči', role: 'Administrátor', type: 'Prihlásenie', action: 'Prihlásil sa do systému', timestamp: '2026-06-22T08:02:00', ip: '91.127.44.10' },
  { id: 'a-2', user: 'Jakub Šimák', role: 'Skladník', type: 'Prihlásenie', action: 'Prihlásil sa do systému', timestamp: '2026-06-22T06:31:00', ip: '78.98.12.5' },
  { id: 'a-3', user: 'Jakub Šimák', role: 'Skladník', type: 'Sklad', action: 'Naskladnil 12 ks', target: 'Fairtex BGV1 – čierne', timestamp: '2026-06-22T06:44:00', ip: '78.98.12.5' },
  { id: 'a-4', user: 'Jakub Šimák', role: 'Skladník', type: 'Sklad', action: 'Presun 6 ks z Trnava → Bratislava', target: 'Octagon Pro – 12oz', timestamp: '2026-06-22T07:10:00', ip: '78.98.12.5' },
  { id: 'a-5', user: 'Patrik Mikuš', role: 'Podpora/Operátor', type: 'Prihlásenie', action: 'Prihlásil sa do systému', timestamp: '2026-06-22T09:01:00', ip: '188.123.9.77' },
  { id: 'a-6', user: 'Patrik Mikuš', role: 'Podpora/Operátor', type: 'Objednávka', action: 'Vytvoril objednávku', target: 'OBJ-1043', timestamp: '2026-06-22T09:14:00', ip: '188.123.9.77' },
  { id: 'a-7', user: 'Patrik Mikuš', role: 'Podpora/Operátor', type: 'Zákazník', action: 'Upravil zákazníka', target: 'Lukáš Polák', timestamp: '2026-06-22T09:22:00', ip: '188.123.9.77' },
  { id: 'a-8', user: 'Lucia Bieliková', role: 'Manažér', type: 'Prihlásenie', action: 'Prihlásila sa do systému', timestamp: '2026-06-22T08:40:00', ip: '91.127.44.21' },
  { id: 'a-9', user: 'Lucia Bieliková', role: 'Manažér', type: 'Objednávka', action: 'Zmenila stav na „Odoslaná"', target: 'OBJ-1040', timestamp: '2026-06-22T08:52:00', ip: '91.127.44.21' },
  { id: 'a-10', user: 'Lucia Bieliková', role: 'Manažér', type: 'Produkt', action: 'Upravila cenu produktu', target: 'Tričko Octagon Bare Knuckle', timestamp: '2026-06-22T10:03:00', ip: '91.127.44.21' },
  { id: 'a-11', user: 'Eva Repková', role: 'Účtovník', type: 'Prihlásenie', action: 'Prihlásila sa do systému', timestamp: '2026-06-22T10:15:00', ip: '78.141.2.88' },
  { id: 'a-12', user: 'Eva Repková', role: 'Účtovník', type: 'Faktúra', action: 'Vystavila faktúru', target: 'FA2026-0048', timestamp: '2026-06-22T10:26:00', ip: '78.141.2.88' },
  { id: 'a-13', user: 'Eva Repková', role: 'Účtovník', type: 'Faktúra', action: 'Spustila synchronizáciu s mPohoda', timestamp: '2026-06-22T10:31:00', ip: '78.141.2.88' },
  { id: 'a-14', user: 'Martin Krajči', role: 'Administrátor', type: 'Nastavenia', action: 'Zmenil prah dopravy zadarmo na 150 €', timestamp: '2026-06-22T11:05:00', ip: '91.127.44.10' },
  { id: 'a-15', user: 'Martin Krajči', role: 'Administrátor', type: 'Tím', action: 'Zmenil heslo používateľa', target: 'Patrik Mikuš', timestamp: '2026-06-22T11:12:00', ip: '91.127.44.10' },
  { id: 'a-16', user: 'Nina Petríková', role: 'Marketing', type: 'Marketing', action: 'Vytvorila kupón', target: 'LETO15', timestamp: '2026-06-22T11:40:00', ip: '85.216.7.34' },
  { id: 'a-17', user: 'Nina Petríková', role: 'Marketing', type: 'Marketing', action: 'Naplánovala kampaň „Letná kolekcia"', timestamp: '2026-06-22T11:48:00', ip: '85.216.7.34' },
  { id: 'a-18', user: 'Jakub Šimák', role: 'Skladník', type: 'Sklad', action: 'Korekcia skladu −1 ks (poškodené)', target: 'Mikina Public Enemy', timestamp: '2026-06-22T12:20:00', ip: '78.98.12.5' },
  { id: 'a-19', user: 'Patrik Mikuš', role: 'Podpora/Operátor', type: 'Objednávka', action: 'Stornoval objednávku', target: 'OBJ-1032', timestamp: '2026-06-22T13:02:00', ip: '188.123.9.77' },
  { id: 'a-20', user: 'Lucia Bieliková', role: 'Manažér', type: 'Zákazník', action: 'Pridala zákazníka', target: 'Roman Kollár', timestamp: '2026-06-22T13:35:00', ip: '91.127.44.21' },

  { id: 'a-21', user: 'Martin Krajči', role: 'Administrátor', type: 'Prihlásenie', action: 'Prihlásil sa do systému', timestamp: '2026-06-21T18:50:00', ip: '91.127.44.10' },
  { id: 'a-22', user: 'Eva Repková', role: 'Účtovník', type: 'Faktúra', action: 'Stiahla PDF faktúry', target: 'FA2026-0045', timestamp: '2026-06-21T16:12:00', ip: '78.141.2.88' },
  { id: 'a-23', user: 'Jakub Šimák', role: 'Skladník', type: 'Sklad', action: 'Spustil inventúru skladu Bratislava', timestamp: '2026-06-21T14:05:00', ip: '78.98.12.5' },
  { id: 'a-24', user: 'Nina Petríková', role: 'Marketing', type: 'Produkt', action: 'Upravila popis produktu', target: 'Rashguard Hayabusa Geo', timestamp: '2026-06-21T11:20:00', ip: '85.216.7.34' },
  { id: 'a-25', user: 'Patrik Mikuš', role: 'Podpora/Operátor', type: 'Objednávka', action: 'Vytvoril objednávku (telefonická)', target: 'OBJ-1041', timestamp: '2026-06-21T10:08:00', ip: '188.123.9.77' },
  { id: 'a-26', user: 'Lucia Bieliková', role: 'Manažér', type: 'Marketing', action: 'Upravila akciu „Octagon Sale"', timestamp: '2026-06-20T15:44:00', ip: '91.127.44.21' },
  { id: 'a-27', user: 'Martin Krajči', role: 'Administrátor', type: 'Nastavenia', action: 'Vypol platobnú metódu Dobierka', timestamp: '2026-06-20T13:10:00', ip: '91.127.44.10' },
  { id: 'a-28', user: 'Martin Krajči', role: 'Administrátor', type: 'Tím', action: 'Pozval používateľa', target: 'Nina Petríková', timestamp: '2026-06-20T09:30:00', ip: '91.127.44.10' },
  { id: 'a-29', user: 'Eva Repková', role: 'Účtovník', type: 'Prihlásenie', action: 'Neúspešné prihlásenie (nesprávne heslo)', timestamp: '2026-06-19T08:03:00', ip: '78.141.2.88' },
  { id: 'a-30', user: 'Eva Repková', role: 'Účtovník', type: 'Faktúra', action: 'Upravila faktúru', target: 'FA2026-0043', timestamp: '2026-06-19T08:09:00', ip: '78.141.2.88' },
  { id: 'a-31', user: 'Jakub Šimák', role: 'Skladník', type: 'Sklad', action: 'Naskladnil 50 ks', target: 'Bandáže Octagon 4,5m', timestamp: '2026-06-19T07:22:00', ip: '78.98.12.5' },
  { id: 'a-32', user: 'Lucia Bieliková', role: 'Manažér', type: 'Produkt', action: 'Pridala nový produkt', target: 'Boxerské rukavice Octagon Pro', timestamp: '2026-06-18T16:40:00', ip: '91.127.44.21' },
  { id: 'a-33', user: 'Patrik Mikuš', role: 'Podpora/Operátor', type: 'Zákazník', action: 'Upravil kontaktné údaje', target: 'Adam Kováč', timestamp: '2026-06-18T14:18:00', ip: '188.123.9.77' },
  { id: 'a-34', user: 'Martin Krajči', role: 'Administrátor', type: 'Nastavenia', action: 'Aktualizoval firemné údaje', timestamp: '2026-06-18T11:00:00', ip: '91.127.44.10' },
  { id: 'a-35', user: 'Nina Petríková', role: 'Marketing', type: 'Marketing', action: 'Zmazala vypršaný kupón', target: 'BJJ20', timestamp: '2026-06-18T10:12:00', ip: '85.216.7.34' },
  { id: 'a-36', user: 'Jakub Šimák', role: 'Skladník', type: 'Sklad', action: 'Presun 4 ks z Externý → Bratislava', target: 'Yokkao Carbon – L', timestamp: '2026-06-18T08:05:00', ip: '78.98.12.5' },
];
