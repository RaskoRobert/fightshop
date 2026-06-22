export type Role = 'Administrátor' | 'Manažér' | 'Skladník' | 'Účtovník' | 'Podpora/Operátor' | 'Marketing';

export type ModuleKey =
  | 'objednavky'
  | 'produkty'
  | 'sklad'
  | 'zakaznici'
  | 'fakturacia'
  | 'statistiky'
  | 'marketing'
  | 'tim'
  | 'nastavenia';

export type PermissionKey = 'view' | 'create' | 'edit' | 'delete' | 'export';

export type Permissions = Record<ModuleKey, Record<PermissionKey, boolean>>;

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  status: 'Aktívny' | 'Pozvaný' | 'Neaktívny';
  lastLogin: string;
  avatarColor: string;
  permissions?: Permissions;
}

export type StockStatus = 'Skladom' | 'Nízky stav' | 'Vypredané' | 'Na ceste';

export type WarehouseId = 'bratislava' | 'trnava' | 'externy';

export interface WarehouseInfo {
  id: WarehouseId;
  name: string;
  short: string;
  city: string;
  address: string;
}

/** Rozdelenie skladových zásob do troch skladov. */
export type WarehouseStock = Record<WarehouseId, number>;

export interface Variant {
  id: string;
  size?: string;
  color?: string;
  sku: string;
  stock: number;
  reserved?: number;
  location?: string;
  warehouseStock: WarehouseStock;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  category: string;
  subcategory: string;
  brand: string;
  price: number;
  salePrice?: number;
  vatRate: number;
  sku: string;
  ean?: string;
  variants: Variant[];
  images: string[];
  imageColor: string;
  imageEmoji: string;
  stock: number;
  reserved: number;
  minStock: number;
  location: string;
  warehouseStock: WarehouseStock;
  cost: number;
  status: 'Aktívny' | 'Skrytý' | 'Výpredaj' | 'Koncept';
  createdAt: string;
  sales30d: number;
}

export type OrderStatus = 'Nová' | 'Spracováva sa' | 'Pripravená' | 'Odoslaná' | 'Doručená' | 'Stornovaná' | 'Vrátená';
export type PaymentMethod = 'Kartou' | 'Dobierka' | 'Prevodom';
export type ShippingMethod = 'DPD kuriér' | 'Osobný odber Bratislava' | 'Packeta';

export interface OrderItem {
  productId: string;
  name: string;
  variant?: string;
  qty: number;
  price: number;
  imageColor: string;
  imageEmoji: string;
}

export interface Order {
  id: string;
  number: string;
  date: string;
  customerId: string;
  customerName: string;
  email: string;
  phone: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  vat: number;
  total: number;
  status: OrderStatus;
  payment: PaymentMethod;
  shippingMethod: ShippingMethod;
  shippingAddress: string;
  billingAddress: string;
  note?: string;
  invoiceId?: string;
  timeline: { status: OrderStatus | 'Vytvorená'; date: string; note?: string }[];
}

export type CustomerSegment = 'Nový' | 'Vracajúci sa' | 'VIP';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  ordersCount: number;
  ltv: number;
  avgOrder: number;
  lastOrder: string;
  segment: CustomerSegment;
  registeredAt: string;
  tags: string[];
  note?: string;
  avatarColor: string;
}

export type InvoiceStatus = 'Zaplatená' | 'Nezaplatená' | 'Po splatnosti' | 'Stornovaná';

export interface Invoice {
  id: string;
  number: string;
  date: string;
  dueDate: string;
  customerId: string;
  customerName: string;
  customerAddress: string;
  customerVAT?: string;
  orderId?: string;
  items: { name: string; qty: number; price: number; vatRate: number }[];
  subtotal: number;
  vat: number;
  total: number;
  status: InvoiceStatus;
  payment: PaymentMethod;
  variableSymbol: string;
}

export interface StockMovement {
  id: string;
  date: string;
  productName: string;
  variant?: string;
  type: 'Príjem' | 'Výdaj' | 'Korekcia' | 'Vrátenie' | 'Presun';
  qty: number;
  user: string;
  note?: string;
  /** Sklad, ktorého sa pohyb týka (pri presune zdrojový sklad). */
  warehouse?: string;
  /** Cieľový sklad pri presune medzi skladmi. */
  warehouseTo?: string;
}

export type BannerStatus = 'Aktívny' | 'Naplánovaný' | 'Neaktívny' | 'Ukončený';

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  /** Umiestnenie na hlavnej stránke eshopu. */
  position: string;
  link: string;
  /** Pozadie náhľadu (gradient CSS alebo farba). */
  background: string;
  emoji: string;
  status: BannerStatus;
  startDate: string;
  endDate: string;
  /** Poradie zobrazenia v rámci pozície. */
  order: number;
  impressions: number;
  clicks: number;
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: '%' | '€';
  validFrom: string;
  validTo: string;
  uses: number;
  maxUses: number;
  status: 'Aktívny' | 'Vypršaný' | 'Vyčerpaný';
}

export interface Notification {
  id: string;
  type: 'order' | 'stock' | 'invoice' | 'customer';
  title: string;
  description: string;
  time: string;
  unread: boolean;
}

export type ActivityType =
  | 'Prihlásenie'
  | 'Objednávka'
  | 'Sklad'
  | 'Produkt'
  | 'Faktúra'
  | 'Zákazník'
  | 'Marketing'
  | 'Nastavenia'
  | 'Tím';

/** Záznam o aktivite používateľa (audit log) — viditeľný iba pre administrátora. */
export interface ActivityLog {
  id: string;
  user: string;
  role: Role;
  type: ActivityType;
  action: string;
  target?: string;
  timestamp: string;
  ip: string;
}
