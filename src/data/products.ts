import type { Product } from '../types';
import { slugify } from '../lib/utils';
import { splitStock } from './warehouses';

const SIZES_CLOTHES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SIZES_OUNCE = ['10oz', '12oz', '14oz', '16oz'];
const SIZES_PANTS = ['S', 'M', 'L', 'XL'];

type Seed = {
  name: string;
  category: string;
  subcategory: string;
  brand: string;
  price: number;
  salePrice?: number;
  sku: string;
  ean?: string;
  sizes?: string[];
  colors?: string[];
  imageColor: string;
  imageEmoji: string;
  stock: number;
  reserved?: number;
  minStock: number;
  cost: number;
  status?: Product['status'];
  sales30d?: number;
  description?: string;
};

const SEEDS: Seed[] = [
  // Octagon Muži – Tašky
  { name: 'Ruksak – Octagon – Zuby', category: 'octagon-muzi', subcategory: 'octagon-ruksaky', brand: 'Octagon', price: 35, sku: 'OCT-RUK-ZUB', imageColor: '#1a1a1a', imageEmoji: '🎒', stock: 14, reserved: 2, minStock: 5, cost: 16, sales30d: 8 },
  { name: 'Športová taška – Octagon – Shadow', category: 'octagon-muzi', subcategory: 'octagon-ruksaky', brand: 'Octagon', price: 65, sku: 'OCT-BAG-SHA', imageColor: '#222', imageEmoji: '🎒', stock: 7, reserved: 1, minStock: 4, cost: 28, sales30d: 5 },
  { name: 'Ladvinka – Octagon – Legion – čierna', category: 'octagon-muzi', subcategory: 'octagon-ruksaky', brand: 'Octagon', price: 20, sku: 'OCT-WST-LEG', imageColor: '#0e0e0e', imageEmoji: '👜', stock: 22, minStock: 6, cost: 8, sales30d: 11 },
  { name: 'Ladvinka – Octagon – Shadow – sivá', category: 'octagon-muzi', subcategory: 'octagon-ruksaky', brand: 'Octagon', price: 22, sku: 'OCT-WST-SHA', imageColor: '#3a3a3a', imageEmoji: '👜', stock: 3, minStock: 6, cost: 9, sales30d: 4, status: 'Aktívny' },

  // Octagon Muži – Tričká
  { name: 'Tričko – Octagon – Bare Knuckle – čierne', category: 'octagon-muzi', subcategory: 'octagon-tricka', brand: 'Octagon', price: 33, sku: 'OCT-T-BK-BLK', sizes: SIZES_CLOTHES, imageColor: '#111', imageEmoji: '👕', stock: 28, reserved: 3, minStock: 10, cost: 12, sales30d: 18 },
  { name: 'Tričko – Octagon – Small Logo – bordové', category: 'octagon-muzi', subcategory: 'octagon-tricka', brand: 'Octagon', price: 25, sku: 'OCT-T-SL-BUR', sizes: SIZES_CLOTHES, imageColor: '#7a1c1c', imageEmoji: '👕', stock: 45, minStock: 12, cost: 9, sales30d: 22 },
  { name: 'Tričko – Octagon – Trenuj Sporty Walki 2 – biele', category: 'octagon-muzi', subcategory: 'octagon-tricka', brand: 'Octagon', price: 33, sku: 'OCT-T-TSW2-WHT', sizes: SIZES_CLOTHES, imageColor: '#f5f5f5', imageEmoji: '👕', stock: 19, minStock: 10, cost: 12, sales30d: 14 },
  { name: 'Tričko – Octagon – Original Logo – čierne', category: 'octagon-muzi', subcategory: 'octagon-tricka', brand: 'Octagon', price: 28, sku: 'OCT-T-OL-BLK', sizes: SIZES_CLOTHES, imageColor: '#0a0a0a', imageEmoji: '👕', stock: 0, minStock: 12, cost: 10, sales30d: 24, status: 'Aktívny' },
  { name: 'Polo – Octagon – Klasik – čierne', category: 'octagon-muzi', subcategory: 'octagon-polokosele', brand: 'Octagon', price: 39, sku: 'OCT-P-KLA-BLK', sizes: SIZES_CLOTHES, imageColor: '#1c1c1c', imageEmoji: '👕', stock: 12, minStock: 6, cost: 16, sales30d: 6 },

  // Octagon Muži – Mikiny
  { name: 'Mikina s kapucňou – Octagon – Shadow – čierna', category: 'octagon-muzi', subcategory: 'octagon-mikiny-kapucna', brand: 'Octagon', price: 65, sku: 'OCT-H-SHA-BLK', sizes: SIZES_CLOTHES, imageColor: '#0d0d0d', imageEmoji: '🧥', stock: 18, reserved: 2, minStock: 8, cost: 28, sales30d: 9 },
  { name: 'Mikina bez kapucne – Octagon – Original – čierna', category: 'octagon-muzi', subcategory: 'octagon-mikiny-bez-kapucne', brand: 'Octagon', price: 55, sku: 'OCT-S-ORI-BLK', sizes: SIZES_CLOTHES, imageColor: '#171717', imageEmoji: '🧥', stock: 11, minStock: 6, cost: 22, sales30d: 7 },
  { name: 'Bunda – Octagon – Tactical – čierna', category: 'octagon-muzi', subcategory: 'octagon-bundy', brand: 'Octagon', price: 89, sku: 'OCT-J-TAC-BLK', sizes: SIZES_CLOTHES, imageColor: '#0b0b0b', imageEmoji: '🧥', stock: 6, minStock: 4, cost: 38, sales30d: 3 },
  { name: 'Tepláky – Octagon – Small Logo – čierne', category: 'octagon-muzi', subcategory: 'octagon-teplaky', brand: 'Octagon', price: 49, sku: 'OCT-SP-SL-BLK', sizes: SIZES_CLOTHES, imageColor: '#1a1a1a', imageEmoji: '👖', stock: 24, minStock: 8, cost: 18, sales30d: 12 },
  { name: 'Šortky – Octagon – Bare Knuckle – čierne', category: 'octagon-muzi', subcategory: 'octagon-kratase', brand: 'Octagon', price: 35, sku: 'OCT-SH-BK-BLK', sizes: SIZES_PANTS, imageColor: '#101010', imageEmoji: '🩳', stock: 31, minStock: 10, cost: 13, sales30d: 16 },
  { name: 'Šiltovka – Octagon – Logo – čierna', category: 'octagon-muzi', subcategory: 'octagon-siltovky', brand: 'Octagon', price: 22, sku: 'OCT-CAP-LOG-BLK', imageColor: '#0e0e0e', imageEmoji: '🧢', stock: 38, minStock: 12, cost: 7, sales30d: 19 },
  { name: 'Tielko – Octagon – Tank Logo – biele', category: 'octagon-muzi', subcategory: 'octagon-tielka', brand: 'Octagon', price: 22, sku: 'OCT-TT-LOG-WHT', sizes: SIZES_CLOTHES, imageColor: '#f0f0f0', imageEmoji: '🎽', stock: 16, minStock: 8, cost: 8, sales30d: 7 },

  // Octagon Ženy
  { name: 'Dámske tričko – Octagon – Heart – ružové', category: 'octagon-zeny', subcategory: 'octagon-z-tricka', brand: 'Octagon', price: 26, sku: 'OCT-Z-T-HRT-PNK', sizes: SIZES_CLOTHES.slice(0, 5), imageColor: '#ffb3c1', imageEmoji: '👚', stock: 14, minStock: 6, cost: 10, sales30d: 8 },
  { name: 'Dámske legíny – Octagon – Fit – čierne', category: 'octagon-zeny', subcategory: 'octagon-z-leginy', brand: 'Octagon', price: 38, sku: 'OCT-Z-L-FIT-BLK', sizes: SIZES_CLOTHES.slice(0, 5), imageColor: '#111', imageEmoji: '👖', stock: 21, reserved: 3, minStock: 8, cost: 14, sales30d: 13 },
  { name: 'Dámske šortky – Octagon – Run – sivé', category: 'octagon-zeny', subcategory: 'octagon-z-sortky', brand: 'Octagon', price: 28, sku: 'OCT-Z-SH-RUN-GRY', sizes: SIZES_CLOTHES.slice(0, 5), imageColor: '#555', imageEmoji: '🩳', stock: 9, minStock: 6, cost: 11, sales30d: 5 },
  { name: 'Dámska mikina – Octagon – Crop – čierna', category: 'octagon-zeny', subcategory: 'octagon-z-mikiny', brand: 'Octagon', price: 49, sku: 'OCT-Z-H-CRP-BLK', sizes: SIZES_CLOTHES.slice(0, 5), imageColor: '#0d0d0d', imageEmoji: '🧥', stock: 7, minStock: 5, cost: 19, sales30d: 4 },

  // Octagon Deti
  { name: 'Detské tričko – Octagon – Mini – čierne', category: 'octagon-deti', subcategory: 'octagon-d-tricka', brand: 'Octagon', price: 18, sku: 'OCT-D-T-MIN-BLK', sizes: ['122', '128', '134', '140', '146', '152'], imageColor: '#181818', imageEmoji: '👕', stock: 24, minStock: 8, cost: 7, sales30d: 6 },
  { name: 'Detská mikina – Octagon – Junior – sivá', category: 'octagon-deti', subcategory: 'octagon-d-mikiny', brand: 'Octagon', price: 38, sku: 'OCT-D-H-JUN-GRY', sizes: ['122', '128', '134', '140', '146'], imageColor: '#666', imageEmoji: '🧥', stock: 10, minStock: 5, cost: 14, sales30d: 3 },

  // Public Enemy
  { name: 'Tričko – Public Enemy – Strozu Moj', category: 'public-enemy', subcategory: 'pe-tricka', brand: 'Public Enemy', price: 25, sku: 'PE-T-SM', sizes: ['S', 'M', 'XL', 'XXL'], imageColor: '#1a1a1a', imageEmoji: '👕', stock: 17, minStock: 8, cost: 9, sales30d: 11 },
  { name: 'Tričko – Public Enemy – Logo White', category: 'public-enemy', subcategory: 'pe-tricka', brand: 'Public Enemy', price: 25, sku: 'PE-T-LW', sizes: SIZES_CLOTHES, imageColor: '#ededed', imageEmoji: '👕', stock: 23, minStock: 10, cost: 9, sales30d: 14 },
  { name: 'Kukla – Public Enemy – Black', category: 'public-enemy', subcategory: 'pe-kukly', brand: 'Public Enemy', price: 19, sku: 'PE-K-BLK', imageColor: '#0a0a0a', imageEmoji: '🧥', stock: 12, minStock: 6, cost: 6, sales30d: 7 },
  { name: 'Mikina – Public Enemy – Hood – Black', category: 'public-enemy', subcategory: 'pe-mikiny', brand: 'Public Enemy', price: 55, sku: 'PE-H-BLK', sizes: SIZES_CLOTHES, imageColor: '#0f0f0f', imageEmoji: '🧥', stock: 9, minStock: 5, cost: 22, sales30d: 5 },
  { name: 'Šortky – Public Enemy – Fight – Black', category: 'public-enemy', subcategory: 'pe-sortky', brand: 'Public Enemy', price: 32, sku: 'PE-SH-FGT', sizes: SIZES_PANTS, imageColor: '#121212', imageEmoji: '🩳', stock: 14, minStock: 6, cost: 12, sales30d: 6 },

  // Boxerské rukavice
  { name: 'Boxerské rukavice – Fairtex BGV1 – čierne', category: 'bojove-sporty', subcategory: 'boxerske-rukavice', brand: 'Fairtex', price: 89, sku: 'FX-BGV1-BLK', sizes: SIZES_OUNCE, imageColor: '#0a0a0a', imageEmoji: '🥊', stock: 14, reserved: 2, minStock: 6, cost: 42, sales30d: 9 },
  { name: 'Boxerské rukavice – Twins Special BGVL3 – červené', category: 'bojove-sporty', subcategory: 'boxerske-rukavice', brand: 'Twins Special', price: 109, sku: 'TW-BGVL3-RED', sizes: SIZES_OUNCE, imageColor: '#a30000', imageEmoji: '🥊', stock: 8, minStock: 5, cost: 52, sales30d: 6 },
  { name: 'Boxerské rukavice – Octagon – Pro – čierne', category: 'bojove-sporty', subcategory: 'boxerske-rukavice', brand: 'Octagon', price: 69, sku: 'OCT-BG-PRO-BLK', sizes: SIZES_OUNCE, imageColor: '#0f0f0f', imageEmoji: '🥊', stock: 22, reserved: 3, minStock: 8, cost: 28, sales30d: 12 },
  { name: 'Boxerské rukavice – RDX F7 – čierno-zlaté', category: 'bojove-sporty', subcategory: 'boxerske-rukavice', brand: 'RDX', price: 59, sku: 'RDX-F7-BLG', sizes: SIZES_OUNCE, imageColor: '#1a1410', imageEmoji: '🥊', stock: 3, minStock: 6, cost: 24, sales30d: 8 },
  { name: 'Boxerské rukavice – Cleto Reyes – Pro Fight – červené', category: 'bojove-sporty', subcategory: 'boxerske-rukavice', brand: 'Cleto Reyes', price: 219, sku: 'CR-PRO-RED', sizes: ['12oz', '14oz', '16oz'], imageColor: '#b30000', imageEmoji: '🥊', stock: 4, minStock: 2, cost: 110, sales30d: 2 },

  // Sparingové MMA rukavice
  { name: 'Sparingové MMA rukavice – Octagon – Metallic – strieborné', category: 'bojove-sporty', subcategory: 'sparingove-rukavice-mma', brand: 'Octagon', price: 40, sku: 'OCT-MMA-MET-SLV', sizes: ['S', 'M', 'L', 'XL', 'XXL'], imageColor: '#c0c0c0', imageEmoji: '🥊', stock: 12, minStock: 6, cost: 18, sales30d: 8 },
  { name: 'Sparingové MMA rukavice – Fairtex – Super – čierne', category: 'bojove-sporty', subcategory: 'sparingove-rukavice-mma', brand: 'Fairtex', price: 85, sku: 'FX-SPR-SUP-BLK', sizes: ['S', 'M', 'L', 'XL'], imageColor: '#0a0a0a', imageEmoji: '🥊', stock: 5, minStock: 4, cost: 38, sales30d: 4 },

  // MMA rukavice (grappling)
  { name: 'MMA rukavice – Hayabusa T3 – čierne', category: 'bojove-sporty', subcategory: 'rukavice-mma', brand: 'Hayabusa', price: 79, sku: 'HY-T3-BLK', sizes: ['S', 'M', 'L', 'XL'], imageColor: '#0a0a0a', imageEmoji: '🥋', stock: 9, minStock: 5, cost: 36, sales30d: 5 },
  { name: 'MMA rukavice – RDX T1 – červené', category: 'bojove-sporty', subcategory: 'rukavice-mma', brand: 'RDX', price: 45, sku: 'RDX-T1-RED', sizes: ['S', 'M', 'L', 'XL'], imageColor: '#a01010', imageEmoji: '🥋', stock: 16, minStock: 6, cost: 19, sales30d: 9 },

  // Chrániče holení
  { name: 'Chrániče holení – Fairtex SP5 – čierne', category: 'bojove-sporty', subcategory: 'chranice-holeni', brand: 'Fairtex', price: 99, sku: 'FX-SP5-BLK', sizes: ['S', 'M', 'L', 'XL'], imageColor: '#0a0a0a', imageEmoji: '🦵', stock: 11, minStock: 5, cost: 46, sales30d: 6 },
  { name: 'Chrániče holení – Booster BSG – Pro Shield – čierne', category: 'bojove-sporty', subcategory: 'chranice-holeni', brand: 'Booster', price: 89, sku: 'BO-BSG-BLK', sizes: ['S', 'M', 'L', 'XL'], imageColor: '#101010', imageEmoji: '🦵', stock: 6, minStock: 4, cost: 38, sales30d: 4 },
  { name: 'Chrániče holení – Octagon – Pro – červené', category: 'bojove-sporty', subcategory: 'chranice-holeni', brand: 'Octagon', price: 49, sku: 'OCT-SP-PRO-RED', sizes: ['S', 'M', 'L', 'XL'], imageColor: '#9c0a0a', imageEmoji: '🦵', stock: 18, minStock: 6, cost: 21, sales30d: 11 },
  { name: 'Chrániče holení – Twins Special SGL10 – čierno-červené', category: 'bojove-sporty', subcategory: 'chranice-holeni', brand: 'Twins Special', price: 105, sku: 'TW-SGL10-BLR', sizes: ['M', 'L', 'XL'], imageColor: '#3a0606', imageEmoji: '🦵', stock: 0, minStock: 4, cost: 49, sales30d: 5 },

  // Kimoná
  { name: 'BJJ kimono – Fairtex – Pro – biele', category: 'bojove-sporty', subcategory: 'kimona', brand: 'Fairtex', price: 139, sku: 'FX-BJJ-PRO-WHT', sizes: ['A1', 'A2', 'A3', 'A4'], imageColor: '#f4f4f4', imageEmoji: '🥋', stock: 7, minStock: 4, cost: 62, sales30d: 3 },
  { name: 'Judo kimono – Adidas – Champion – biele', category: 'bojove-sporty', subcategory: 'kimona', brand: 'Adidas', price: 119, sku: 'AD-JD-CHM-WHT', sizes: ['150', '160', '170', '180', '190'], imageColor: '#eaeaea', imageEmoji: '🥋', stock: 10, minStock: 5, cost: 54, sales30d: 4 },
  { name: 'Karate kimono – Octagon – Basic – biele', category: 'bojove-sporty', subcategory: 'kimona', brand: 'Octagon', price: 49, sku: 'OCT-KAR-BAS-WHT', sizes: ['140', '150', '160', '170', '180', '190'], imageColor: '#f0f0f0', imageEmoji: '🥋', stock: 22, minStock: 8, cost: 21, sales30d: 9 },
  { name: 'BJJ opasok – Fairtex – modrý', category: 'bojove-sporty', subcategory: 'kimona', brand: 'Fairtex', price: 22, sku: 'FX-BLT-BJJ-BLU', sizes: ['A1', 'A2', 'A3'], imageColor: '#0a4ea8', imageEmoji: '🎗️', stock: 14, minStock: 6, cost: 8, sales30d: 5 },

  // Muay Thai / boxerské trenky
  { name: 'Muay Thai trenky – Yokkao – Carbon – čierne', category: 'bojove-sporty', subcategory: 'muay-thai-trenky', brand: 'Yokkao', price: 65, sku: 'YO-MT-CRB-BLK', sizes: SIZES_PANTS, imageColor: '#0a0a0a', imageEmoji: '🩳', stock: 8, minStock: 4, cost: 28, sales30d: 6 },
  { name: 'Muay Thai trenky – Fairtex – Stripes – červené', category: 'bojove-sporty', subcategory: 'muay-thai-trenky', brand: 'Fairtex', price: 59, sku: 'FX-MT-STR-RED', sizes: SIZES_PANTS, imageColor: '#9a0000', imageEmoji: '🩳', stock: 13, minStock: 5, cost: 24, sales30d: 7 },
  { name: 'Muay Thai trenky – 8 Weapons – Lotus – modré', category: 'bojove-sporty', subcategory: 'muay-thai-trenky', brand: '8 Weapons', price: 55, sku: '8W-LOT-BLU', sizes: SIZES_PANTS, imageColor: '#0a3d8f', imageEmoji: '🩳', stock: 5, minStock: 4, cost: 22, sales30d: 4 },
  { name: 'Boxerské trenky – Octagon – Champion – čierne', category: 'bojove-sporty', subcategory: 'boxerske-trenky', brand: 'Octagon', price: 39, sku: 'OCT-BX-CHM-BLK', sizes: SIZES_PANTS, imageColor: '#0d0d0d', imageEmoji: '🩳', stock: 17, minStock: 6, cost: 16, sales30d: 9 },

  // MMA trenky
  { name: 'MMA trenky – Octagon – Hybrid – čierne', category: 'bojove-sporty', subcategory: 'mma-trenky', brand: 'Octagon', price: 39, sku: 'OCT-MMS-HYB-BLK', sizes: SIZES_PANTS, imageColor: '#0c0c0c', imageEmoji: '🩳', stock: 22, minStock: 8, cost: 16, sales30d: 12 },
  { name: 'MMA trenky – RDX – T2 – červené', category: 'bojove-sporty', subcategory: 'mma-trenky', brand: 'RDX', price: 32, sku: 'RDX-T2-RED', sizes: SIZES_PANTS, imageColor: '#8a0a0a', imageEmoji: '🩳', stock: 4, minStock: 5, cost: 13, sales30d: 5 },

  // Rashguardy
  { name: 'Rashguard – Hayabusa – Geo – čierny', category: 'bojove-sporty', subcategory: 'rashguardy', brand: 'Hayabusa', price: 55, sku: 'HY-RG-GEO-BLK', sizes: SIZES_CLOTHES, imageColor: '#0e0e0e', imageEmoji: '👕', stock: 13, minStock: 6, cost: 22, sales30d: 7 },
  { name: 'Rashguard – Octagon – Skull – biely', category: 'bojove-sporty', subcategory: 'rashguardy', brand: 'Octagon', price: 35, sku: 'OCT-RG-SKL-WHT', sizes: SIZES_CLOTHES, imageColor: '#eaeaea', imageEmoji: '👕', stock: 19, minStock: 7, cost: 14, sales30d: 10 },
  { name: 'Dámsky rashguard – Octagon – Tiger – čierny', category: 'bojove-sporty', subcategory: 'damske-rashguardy', brand: 'Octagon', price: 38, sku: 'OCT-Z-RG-TIG-BLK', sizes: SIZES_CLOTHES.slice(0, 5), imageColor: '#1a1a1a', imageEmoji: '👚', stock: 9, minStock: 5, cost: 15, sales30d: 5 },

  // Prilby
  { name: 'Boxerská prilba – Fairtex HG3 – čierna', category: 'bojove-sporty', subcategory: 'boxerske-prilby', brand: 'Fairtex', price: 119, sku: 'FX-HG3-BLK', sizes: ['S', 'M', 'L'], imageColor: '#0a0a0a', imageEmoji: '⛑️', stock: 6, minStock: 3, cost: 58, sales30d: 3 },
  { name: 'Boxerská prilba – Octagon – Open Face – červená', category: 'bojove-sporty', subcategory: 'boxerske-prilby', brand: 'Octagon', price: 65, sku: 'OCT-HG-OF-RED', sizes: ['S', 'M', 'L'], imageColor: '#8a0a0a', imageEmoji: '⛑️', stock: 11, minStock: 4, cost: 26, sales30d: 5 },

  // Boxovacie vrecia + lapy
  { name: 'Boxovacie vrece – Fairtex HB6 – 180cm', category: 'bojove-sporty', subcategory: 'boxovacie-vrecia', brand: 'Fairtex', price: 219, sku: 'FX-HB6-180', imageColor: '#1a1a1a', imageEmoji: '🥊', stock: 3, minStock: 2, cost: 110, sales30d: 1 },
  { name: 'Pytlovka – Fairtex BGV9 – Mexican Style', category: 'bojove-sporty', subcategory: 'pytlovky', brand: 'Fairtex', price: 79, sku: 'FX-BGV9-MX', sizes: ['M', 'L', 'XL'], imageColor: '#0c0c0c', imageEmoji: '🥊', stock: 7, minStock: 4, cost: 32, sales30d: 4 },
  { name: 'Lapy – Twins Special – Pro – čierne', category: 'bojove-sporty', subcategory: 'lapy-palice', brand: 'Twins Special', price: 89, sku: 'TW-PAD-PRO-BLK', imageColor: '#0c0c0c', imageEmoji: '🥊', stock: 5, minStock: 3, cost: 38, sales30d: 3 },

  // Chrániče zubov + uši
  { name: 'Chránič na zuby – Safejawz – Marvel – Deadpool', category: 'bojove-sporty', subcategory: 'chranice-zuby', brand: 'Safejawz', price: 25, sku: 'SJ-MG-DPL', imageColor: '#9a0000', imageEmoji: '🦷', stock: 16, minStock: 6, cost: 9, sales30d: 8 },
  { name: 'Chránič na zuby – Opro – Gold – čierny', category: 'bojove-sporty', subcategory: 'chranice-zuby', brand: 'Opro', price: 35, sku: 'OP-GOLD-BLK', imageColor: '#0e0e0e', imageEmoji: '🦷', stock: 9, minStock: 5, cost: 14, sales30d: 6 },
  { name: 'Chránič uší – Cliff Keen – Tornado – čierny', category: 'bojove-sporty', subcategory: 'chranic-usi', brand: 'Top Ten', price: 32, sku: 'CK-TRN-BLK', imageColor: '#111', imageEmoji: '🎧', stock: 12, minStock: 5, cost: 14, sales30d: 4 },

  // Bandáže
  { name: 'Bandáže – Octagon – 4,5m – červené', category: 'bojove-sporty', subcategory: 'bandaze', brand: 'Octagon', price: 8, sku: 'OCT-BND-450-RED', imageColor: '#a30000', imageEmoji: '🩹', stock: 86, minStock: 30, cost: 2.5, sales30d: 42 },
  { name: 'Bandáže – Fairtex – 4,5m – čierne', category: 'bojove-sporty', subcategory: 'bandaze', brand: 'Fairtex', price: 12, sku: 'FX-BND-450-BLK', imageColor: '#0d0d0d', imageEmoji: '🩹', stock: 54, minStock: 25, cost: 4, sales30d: 28 },

  // Obuv
  { name: 'Zápasnícke tenisky – Adidas – HVC – modré', category: 'bojove-sporty', subcategory: 'sportova-obuv', brand: 'Adidas', price: 99, sku: 'AD-WR-HVC-BLU', sizes: ['38', '39', '40', '41', '42', '43', '44', '45'], imageColor: '#0a3d8f', imageEmoji: '👟', stock: 8, minStock: 4, cost: 52, sales30d: 5 },
  { name: 'Boxerské tenisky – Adidas – Box Hog 4 – čierne', category: 'bojove-sporty', subcategory: 'sportova-obuv', brand: 'Adidas', price: 119, sku: 'AD-BH4-BLK', sizes: ['38', '39', '40', '41', '42', '43', '44'], imageColor: '#0a0a0a', imageEmoji: '👟', stock: 4, minStock: 3, cost: 62, sales30d: 3 },

  // Doplnky
  { name: 'Suspenzor – Shock Doctor – Ultra Pro', category: 'bojove-sporty', subcategory: 'suspenzory', brand: 'Top Ten', price: 35, sku: 'SD-SUSP-PRO', sizes: ['S', 'M', 'L', 'XL'], imageColor: '#111', imageEmoji: '🛡️', stock: 14, minStock: 5, cost: 14, sales30d: 5 },
  { name: 'Sauna oblek – RDX – Pro – čierny', category: 'bojove-sporty', subcategory: 'sauna-obleky', brand: 'RDX', price: 42, sku: 'RDX-SAU-PRO-BLK', sizes: ['M', 'L', 'XL', 'XXL'], imageColor: '#0a0a0a', imageEmoji: '🥋', stock: 7, minStock: 4, cost: 18, sales30d: 3 },
  { name: 'Medicinbal – Octagon – 5kg', category: 'bojove-sporty', subcategory: 'doplnky', brand: 'Octagon', price: 39, sku: 'OCT-MED-5KG', imageColor: '#3a0606', imageEmoji: '⚫', stock: 9, minStock: 4, cost: 16, sales30d: 4 },
];

export const PRODUCTS: Product[] = SEEDS.map((s, idx): Product => {
  const variants = (s.sizes || []).map((size, vi) => {
    const vStock = Math.max(0, Math.round((s.stock / (s.sizes?.length || 1)) + (vi % 3 === 0 ? -1 : 1)));
    return {
      id: `${s.sku}-${size}`,
      size,
      sku: `${s.sku}-${size}`,
      stock: vStock,
      reserved: vi === 0 ? (s.reserved || 0) : 0,
      location: `${String.fromCharCode(65 + (idx % 8))}-${(idx % 20) + 1}-${vi + 1}`,
      warehouseStock: splitStock(vStock, idx + vi),
    };
  });
  const status: Product['status'] = s.status || (s.stock === 0 ? 'Aktívny' : 'Aktívny');
  return {
    id: `p-${idx + 1}`,
    name: s.name,
    slug: slugify(s.name),
    description: s.description || `${s.name} – kvalitný výrobok od značky ${s.brand}. Vhodný pre tréning aj zápas.`,
    category: s.category,
    subcategory: s.subcategory,
    brand: s.brand,
    price: s.price,
    salePrice: s.salePrice,
    vatRate: 20,
    sku: s.sku,
    ean: s.ean || `858${String(1000000 + idx * 7).slice(0, 7)}${String(idx).padStart(2, '0')}`,
    variants,
    images: [],
    imageColor: s.imageColor,
    imageEmoji: s.imageEmoji,
    stock: s.stock,
    reserved: s.reserved || 0,
    minStock: s.minStock,
    location: `${String.fromCharCode(65 + (idx % 8))}-${(idx % 20) + 1}`,
    warehouseStock: splitStock(s.stock, idx),
    cost: s.cost,
    status,
    createdAt: new Date(2025, (idx * 3) % 12, ((idx * 7) % 28) + 1).toISOString(),
    sales30d: s.sales30d || 0,
  };
});

export function getStockStatus(p: Pick<Product, 'stock' | 'minStock'>): 'Skladom' | 'Nízky stav' | 'Vypredané' {
  if (p.stock === 0) return 'Vypredané';
  if (p.stock <= p.minStock) return 'Nízky stav';
  return 'Skladom';
}
