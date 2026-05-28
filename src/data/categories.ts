export interface CategoryNode {
  id: string;
  name: string;
  children?: CategoryNode[];
}

export const CATEGORIES: CategoryNode[] = [
  {
    id: 'bojove-sporty',
    name: 'Bojové športy – Výbava',
    children: [
      { id: 'chranice-holeni', name: 'Chrániče holení' },
      { id: 'boxerske-rukavice', name: 'Boxerské rukavice' },
      { id: 'sparingove-rukavice-mma', name: 'Sparingové rukavice MMA' },
      { id: 'rukavice-mma', name: 'Rukavice MMA' },
      { id: 'sportova-obuv', name: 'Športová obuv' },
      { id: 'pytlovky', name: 'Boxerské rukavice – Pytlovky' },
      { id: 'boxovacie-vrecia', name: 'Boxovacie vrecia' },
      { id: 'kimona', name: 'Kimoná' },
      { id: 'boxerske-prilby', name: 'Boxerské prilby' },
      { id: 'rashguardy', name: 'Rashguardy' },
      { id: 'damske-rashguardy', name: 'Dámske rashguardy' },
      { id: 'sportove-tricka', name: 'Športové tričká' },
      { id: 'mma-trenky', name: 'MMA trenky' },
      { id: 'muay-thai-trenky', name: 'Muay Thai trenky' },
      { id: 'boxerske-trenky', name: 'Boxerské trenky' },
      { id: 'kompresne-trenky', name: 'Kompresné trenky' },
      { id: 'boxerske-tielka', name: 'Boxerské tielka' },
      { id: 'leginy', name: 'Legíny' },
      { id: 'doplnky', name: 'Doplnky' },
      { id: 'chranic-usi', name: 'Chránič uší' },
      { id: 'suspenzory', name: 'Suspenzory' },
      { id: 'chranice-lakte-koleno', name: 'Chrániče lakťov a kolien' },
      { id: 'lapy-palice', name: 'Lapy a tréningové palice' },
      { id: 'chranice-zuby', name: 'Chrániče na zuby' },
      { id: 'bandaze', name: 'Bandáže' },
      { id: 'damske-fitness-sortky', name: 'Dámske fitness šortky' },
      { id: 'damske-topy', name: 'Dámske topy' },
      { id: 'damske-leginy', name: 'Dámske legíny' },
      { id: 'sportove-tasky', name: 'Športové tašky, ladvinky' },
      { id: 'sauna-obleky', name: 'Sauna obleky' },
    ],
  },
  {
    id: 'octagon-muzi',
    name: 'Octagon – Muži',
    children: [
      { id: 'octagon-bundy', name: 'Bundy' },
      { id: 'octagon-tricka', name: 'Tričká' },
      { id: 'octagon-ruksaky', name: 'Ruksaky / Ladvinky / Tašky' },
      { id: 'octagon-mikiny-bez-kapucne', name: 'Mikiny bez kapucne' },
      { id: 'octagon-siltovky', name: 'Šiltovky / Čiapky' },
      { id: 'octagon-mikiny-kapucna', name: 'Mikiny s kapucňou' },
      { id: 'octagon-teplaky', name: 'Tepláky' },
      { id: 'octagon-kratase', name: 'Kraťase / Plavky' },
      { id: 'octagon-tielka', name: 'Tielka (Tank Top)' },
      { id: 'octagon-doplnky', name: 'Doplnky' },
      { id: 'octagon-polokosele', name: 'Polokošele' },
    ],
  },
  {
    id: 'octagon-zeny',
    name: 'Octagon – Ženy',
    children: [
      { id: 'octagon-z-tricka', name: 'Tričká' },
      { id: 'octagon-z-mikiny', name: 'Mikiny' },
      { id: 'octagon-z-bielizen', name: 'Spodná bielizeň' },
      { id: 'octagon-z-polo', name: 'Polo' },
      { id: 'octagon-z-sortky', name: 'Šortky' },
      { id: 'octagon-z-leginy', name: 'Legíny' },
    ],
  },
  {
    id: 'octagon-deti',
    name: 'Octagon – Deti',
    children: [
      { id: 'octagon-d-mikiny', name: 'Mikiny' },
      { id: 'octagon-d-tricka', name: 'Tričká' },
    ],
  },
  {
    id: 'public-enemy',
    name: 'Public Enemy',
    children: [
      { id: 'pe-tricka', name: 'Tričká' },
      { id: 'pe-kukly', name: 'Kukly' },
      { id: 'pe-mikiny', name: 'Mikiny' },
      { id: 'pe-sortky', name: 'Šortky' },
    ],
  },
  {
    id: 'vypredaj',
    name: 'Výpredaj',
  },
];

export const CATEGORY_MAP: Record<string, { name: string; parentId: string; parentName: string }> = {};
for (const parent of CATEGORIES) {
  if (parent.children) {
    for (const c of parent.children) {
      CATEGORY_MAP[c.id] = { name: c.name, parentId: parent.id, parentName: parent.name };
    }
  }
}

export const BRANDS = [
  'Fairtex',
  'Booster',
  'Twins Special',
  'Octagon',
  'Katsudo',
  'RDX',
  'Fighter',
  'Leone1947',
  'Zebra',
  'Adidas',
  '8 Weapons',
  'Yokkao',
  'Bail',
  'Hayabusa',
  'Cleto Reyes',
  'Rival',
  'Benlee',
  'Top Ten',
  'Super Pro',
  'Pretorian',
  'Opro',
  'Safejawz',
  'Public Enemy',
];
