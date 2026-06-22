import { useState, useMemo } from 'react';
import { Plus, Search, LayoutGrid, List, Pencil, Eye, ImagePlus, X, Save } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { ProductImage } from '../components/ui/ProductImage';
import { Modal } from '../components/ui/Modal';
import { PRODUCTS, getStockStatus } from '../data/products';
import { CATEGORIES, BRANDS, CATEGORY_MAP } from '../data/categories';
import { splitStock } from '../data/warehouses';
import { formatEUR, slugify, cn } from '../lib/utils';
import { useToast } from '../context/ToastContext';
import type { Product, Variant } from '../types';

export function Products() {
  const { push } = useToast();
  const [products, setProducts] = useState<Product[]>(() => [...PRODUCTS]);
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'in' | 'low' | 'out'>('all');
  const [sort, setSort] = useState<'name' | 'price-asc' | 'price-desc' | 'sales' | 'stock'>('sales');
  const [addOpen, setAddOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const saveProduct = (updated: Product) => {
    // Zapíšeme aj do zdieľaného poľa, aby zmenu videli aj ostatné sekcie (sklad, dashboard).
    const idx = PRODUCTS.findIndex((p) => p.id === updated.id);
    if (idx >= 0) PRODUCTS[idx] = updated;
    setProducts((arr) => arr.map((p) => (p.id === updated.id ? updated : p)));
    push(`Produkt „${updated.name}" bol uložený`);
    setEditProduct(null);
  };

  const filtered = useMemo(() => {
    let list = products;
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s));
    }
    if (category) list = list.filter((p) => p.category === category || p.subcategory === category);
    if (brand) list = list.filter((p) => p.brand === brand);
    if (stockFilter !== 'all') {
      list = list.filter((p) => {
        const s = getStockStatus(p);
        if (stockFilter === 'in') return s === 'Skladom';
        if (stockFilter === 'low') return s === 'Nízky stav';
        return s === 'Vypredané';
      });
    }
    list = [...list];
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'sales') list.sort((a, b) => b.sales30d - a.sales30d);
    if (sort === 'stock') list.sort((a, b) => b.stock - a.stock);
    return list;
  }, [products, search, category, brand, stockFilter, sort]);

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Produkty</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">Katalóg produktov, varianty a ceny. Celkom {products.length} produktov.</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="btn-primary">
          <Plus className="h-4 w-4" /> Pridať produkt
        </button>
      </div>

      <div className="card p-3 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Hľadať podľa názvu alebo SKU..."
            className="input pl-10"
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="input lg:w-56">
          <option value="">Všetky kategórie</option>
          {CATEGORIES.map((p) => (
            <optgroup key={p.id} label={p.name}>
              <option value={p.id}>Všetko v: {p.name}</option>
              {p.children?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </optgroup>
          ))}
        </select>
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className="input lg:w-44">
          <option value="">Všetky značky</option>
          {BRANDS.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value as never)} className="input lg:w-40">
          <option value="all">Všetky stavy</option>
          <option value="in">Skladom</option>
          <option value="low">Nízky stav</option>
          <option value="out">Vypredané</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as never)} className="input lg:w-44">
          <option value="sales">Top predaj</option>
          <option value="name">Názov A-Z</option>
          <option value="price-asc">Cena rastúco</option>
          <option value="price-desc">Cena klesajúco</option>
          <option value="stock">Sklad</option>
        </select>
        <div className="flex border border-ink-200 dark:border-ink-700 rounded-fs overflow-hidden self-stretch">
          <button onClick={() => setView('list')} className={cn('px-3 flex items-center', view === 'list' ? 'bg-navy-600 text-white' : 'text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800')}>
            <List className="h-4 w-4" />
          </button>
          <button onClick={() => setView('grid')} className={cn('px-3 flex items-center', view === 'grid' ? 'bg-navy-600 text-white' : 'text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800')}>
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="text-sm text-ink-500 dark:text-ink-300">Zobrazených {filtered.length} z {products.length} produktov</p>

      {view === 'list' ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                  <th className="py-3 px-4">Produkt</th>
                  <th className="py-3 px-2 hidden md:table-cell">SKU</th>
                  <th className="py-3 px-2 hidden lg:table-cell">Kategória</th>
                  <th className="py-3 px-2 hidden lg:table-cell">Značka</th>
                  <th className="py-3 px-2 text-right">Cena</th>
                  <th className="py-3 px-2 text-right">Sklad</th>
                  <th className="py-3 px-2">Stav</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const s = getStockStatus(p);
                  return (
                    <tr key={p.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                      <td className="py-3 px-4">
                        <button onClick={() => setDetailProduct(p)} className="flex items-center gap-3 text-left">
                          <ProductImage color={p.imageColor} emoji={p.imageEmoji} size="sm" />
                          <div className="min-w-0">
                            <p className="font-medium text-ink-900 dark:text-white truncate max-w-md">{p.name}</p>
                            <p className="text-xs text-ink-500 dark:text-ink-300 md:hidden">{p.sku}</p>
                          </div>
                        </button>
                      </td>
                      <td className="py-3 px-2 text-ink-700 dark:text-ink-200 font-mono text-xs hidden md:table-cell">{p.sku}</td>
                      <td className="py-3 px-2 text-ink-700 dark:text-ink-200 hidden lg:table-cell">{CATEGORY_MAP[p.subcategory]?.name || '—'}</td>
                      <td className="py-3 px-2 text-ink-700 dark:text-ink-200 hidden lg:table-cell">{p.brand}</td>
                      <td className="py-3 px-2 text-right font-semibold tabular-nums text-ink-900 dark:text-white">{formatEUR(p.price)}</td>
                      <td className="py-3 px-2 text-right tabular-nums text-ink-900 dark:text-white">{p.stock}</td>
                      <td className="py-3 px-2">
                        <Badge tone={s === 'Vypredané' ? 'danger' : s === 'Nízky stav' ? 'warning' : 'success'}>{s}</Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => setDetailProduct(p)} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Zobraziť"><Eye className="h-4 w-4" /></button>
                        <button onClick={() => setEditProduct(p)} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Upraviť"><Pencil className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map((p) => {
            const s = getStockStatus(p);
            return (
              <div
                key={p.id}
                onClick={() => setDetailProduct(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') setDetailProduct(p); }}
                className="card overflow-hidden text-left transition-all ease-fs hover:shadow-fs-card hover:-translate-y-0.5 hover:border-navy-400 group cursor-pointer"
              >
                <div className="relative aspect-square flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${p.imageColor}, ${p.imageColor}cc)` }}>
                  <span className="text-6xl">{p.imageEmoji}</span>
                  <div className="absolute top-2 right-2">
                    <Badge tone={s === 'Vypredané' ? 'danger' : s === 'Nízky stav' ? 'warning' : 'success'}>{s}</Badge>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setEditProduct(p); }}
                    className="absolute top-2 left-2 p-1.5 rounded-fs-sm bg-white/90 dark:bg-ink-900/90 text-ink-600 dark:text-ink-200 opacity-0 group-hover:opacity-100 transition-opacity hover:text-navy-600 dark:hover:text-navy-300"
                    title="Upraviť produkt"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="p-3">
                  <p className="text-xs text-ink-500 dark:text-ink-300 mb-1">{p.brand}</p>
                  <p className="text-sm font-medium text-ink-900 dark:text-white line-clamp-2 mb-2">{p.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-ink-900 dark:text-white">{formatEUR(p.price)}</span>
                    <span className="text-xs text-ink-500 dark:text-ink-300">{p.stock} ks</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add product modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Pridať produkt"
        description="Nahadzovanie nového produktu do katalógu Fightshop"
        size="2xl"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setAddOpen(false)}>Zrušiť</button>
            <button className="btn-secondary" onClick={() => { push('Produkt uložený – pridajte ďalší'); }}>Uložiť a pridať ďalší</button>
            <button className="btn-secondary" onClick={() => push('Náhľad otvorený – demo')}>Náhľad na webe</button>
            <button className="btn-primary" onClick={() => { push('Produkt bol uložený'); setAddOpen(false); }}>Uložiť produkt</button>
          </>
        }
      >
        <AddProductForm />
      </Modal>

      {/* Detail modal */}
      <Modal
        open={!!detailProduct}
        onClose={() => setDetailProduct(null)}
        title={detailProduct?.name}
        size="2xl"
      >
        {detailProduct && (
          <ProductDetail
            product={detailProduct}
            onEdit={() => { const p = detailProduct; setDetailProduct(null); setEditProduct(p); }}
          />
        )}
      </Modal>

      {/* Edit modal */}
      <Modal
        open={!!editProduct}
        onClose={() => setEditProduct(null)}
        title={editProduct ? `Upraviť produkt` : ''}
        description="Upravte všetky údaje produktu vrátane kategórie, podkategórie a značky."
        size="2xl"
      >
        {editProduct && <EditProductForm key={editProduct.id} product={editProduct} onSave={saveProduct} onCancel={() => setEditProduct(null)} />}
      </Modal>
    </div>
  );
}

function AddProductForm() {
  const [name, setName] = useState('');
  const [variants, setVariants] = useState<{ size: string; stock: number; sku: string }[]>([
    { size: 'M', stock: 0, sku: '' },
  ]);
  const [tab, setTab] = useState<'info' | 'varianty' | 'galeria' | 'seo'>('info');

  return (
    <div>
      <div className="flex border-b border-ink-200 dark:border-ink-800 mb-4">
        {[
          { k: 'info', l: 'Základné info' },
          { k: 'varianty', l: 'Varianty & sklad' },
          { k: 'galeria', l: 'Galéria' },
          { k: 'seo', l: 'SEO' },
        ].map((t) => (
          <button
            key={t.k}
            onClick={() => setTab(t.k as never)}
            className={cn('px-3 py-2 -mb-px text-sm font-medium border-b-2', tab === t.k ? 'border-navy-600 text-navy-600 dark:border-navy-400 dark:text-navy-400' : 'border-transparent text-ink-500')}
          >
            {t.l}
          </button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="label">Názov produktu</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Boxerské rukavice – Fairtex BGV1 – čierne" />
          </div>
          <div className="md:col-span-2">
            <label className="label">URL slug</label>
            <input className="input bg-ink-50 dark:bg-ink-800" value={slugify(name)} readOnly placeholder="automaticky generované" />
          </div>
          <div className="md:col-span-2">
            <label className="label">Popis</label>
            <textarea className="input min-h-[100px]" placeholder="Popíšte produkt..." />
          </div>
          <div>
            <label className="label">Kategória</label>
            <select className="input">
              <option>Vyberte...</option>
              {CATEGORIES.map((p) => (
                <optgroup key={p.id} label={p.name}>
                  {p.children?.map((c) => <option key={c.id}>{c.name}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Značka</label>
            <select className="input">
              <option>Vyberte...</option>
              {BRANDS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Cena (€)</label>
            <input className="input" type="number" step="0.01" placeholder="0,00" />
          </div>
          <div>
            <label className="label">Akciová cena (€)</label>
            <input className="input" type="number" step="0.01" placeholder="—" />
          </div>
          <div>
            <label className="label">SKU</label>
            <input className="input" placeholder="OCT-T-NEW" />
          </div>
          <div>
            <label className="label">EAN</label>
            <input className="input" placeholder="858..." />
          </div>
          <div>
            <label className="label">DPH (%)</label>
            <select className="input"><option>20 %</option><option>10 %</option><option>0 %</option></select>
          </div>
          <div>
            <label className="label">Stav</label>
            <select className="input"><option>Aktívny</option><option>Koncept</option><option>Skrytý</option></select>
          </div>
        </div>
      )}

      {tab === 'varianty' && (
        <div>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-3">Pridajte veľkosti, farby a sklad pre každý variant.</p>
          <div className="space-y-2 mb-3">
            {variants.map((v, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input className="input flex-1" placeholder="Veľkosť (S, M, L, 14oz...)" value={v.size} onChange={(e) => {
                  const next = [...variants]; next[i].size = e.target.value; setVariants(next);
                }} />
                <input className="input flex-1" placeholder="SKU variantu" value={v.sku} onChange={(e) => {
                  const next = [...variants]; next[i].sku = e.target.value; setVariants(next);
                }} />
                <input className="input w-24" type="number" placeholder="Sklad" value={v.stock || ''} onChange={(e) => {
                  const next = [...variants]; next[i].stock = +e.target.value; setVariants(next);
                }} />
                <button onClick={() => setVariants(variants.filter((_, idx) => idx !== i))} className="p-2 text-ink-400 hover:text-red-500">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setVariants([...variants, { size: '', stock: 0, sku: '' }])} className="btn-secondary text-sm">
            <Plus className="h-4 w-4" /> Pridať variant
          </button>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">Min. stav (alert)</label>
              <input className="input" type="number" placeholder="5" />
            </div>
            <div>
              <label className="label">Umiestnenie v sklade</label>
              <input className="input" placeholder="A-12-3" />
            </div>
            <div>
              <label className="label">Nákupná cena (€)</label>
              <input className="input" type="number" step="0.01" placeholder="0,00" />
            </div>
          </div>
        </div>
      )}

      {tab === 'galeria' && (
        <div>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-3">Hlavná fotka + ďalšie produktové obrázky.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button className="aspect-square rounded-fs-lg border-2 border-dashed border-ink-300 dark:border-ink-700 hover:border-navy-400 flex flex-col items-center justify-center gap-2 text-ink-500 dark:text-ink-300 hover:text-navy-600 dark:hover:text-navy-300 transition-colors">
              <ImagePlus className="h-6 w-6" />
              <span className="text-xs font-medium">Hlavná fotka</span>
            </button>
            {[1, 2, 3].map((i) => (
              <button key={i} className="aspect-square rounded-fs-lg border-2 border-dashed border-ink-200 dark:border-ink-800 hover:border-navy-400 flex flex-col items-center justify-center gap-2 text-ink-400 hover:text-navy-600 dark:hover:text-navy-300 transition-colors">
                <ImagePlus className="h-5 w-5" />
                <span className="text-[10px]">Pridať</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-ink-400 mt-3">Drag & drop, JPG/PNG/WebP, max. 5 MB / obrázok</p>
        </div>
      )}

      {tab === 'seo' && (
        <div className="space-y-4">
          <div>
            <label className="label">Meta title</label>
            <input className="input" placeholder="Boxerské rukavice Fairtex BGV1 | Fightshop" />
          </div>
          <div>
            <label className="label">Meta description</label>
            <textarea className="input min-h-[80px]" placeholder="Kvalitné boxerské rukavice..." />
          </div>
        </div>
      )}
    </div>
  );
}

function ProductDetail({ product, onEdit }: { product: Product; onEdit: () => void }) {
  const [tab, setTab] = useState<'info' | 'varianty' | 'statistiky' | 'seo'>('info');
  const s = getStockStatus(product);
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 mb-5">
        <ProductImage color={product.imageColor} emoji={product.imageEmoji} size="xl" className="!h-48 !w-48" />
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge tone="navy">{product.brand}</Badge>
            <Badge tone={s === 'Vypredané' ? 'danger' : s === 'Nízky stav' ? 'warning' : 'success'}>{s}</Badge>
            <Badge tone="default">{CATEGORY_MAP[product.subcategory]?.name}</Badge>
            <button onClick={onEdit} className="btn-secondary text-xs py-1 ml-auto">
              <Pencil className="h-3.5 w-3.5" /> Upraviť produkt
            </button>
          </div>
          <p className="text-3xl font-bold text-ink-900 dark:text-white mb-1">{formatEUR(product.price)}</p>
          <p className="text-xs text-ink-500 dark:text-ink-300 mb-3">vrátane DPH {product.vatRate} %</p>
          <p className="text-sm text-ink-700 dark:text-ink-200">{product.description}</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            <div>
              <p className="text-xs text-ink-500 dark:text-ink-300">SKU</p>
              <p className="font-mono text-ink-900 dark:text-white">{product.sku}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500 dark:text-ink-300">EAN</p>
              <p className="font-mono text-ink-900 dark:text-white">{product.ean}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500 dark:text-ink-300">Sklad</p>
              <p className="font-semibold text-ink-900 dark:text-white">{product.stock} ks</p>
            </div>
            <div>
              <p className="text-xs text-ink-500 dark:text-ink-300">Predaj 30d</p>
              <p className="font-semibold text-ink-900 dark:text-white">{product.sales30d} ks</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex border-b border-ink-200 dark:border-ink-800 mb-4">
        {[
          { k: 'info', l: 'Info' },
          { k: 'varianty', l: 'Varianty & sklad' },
          { k: 'statistiky', l: 'Štatistiky predaja' },
          { k: 'seo', l: 'SEO' },
        ].map((t) => (
          <button key={t.k} onClick={() => setTab(t.k as never)} className={cn('px-3 py-2 -mb-px text-sm font-medium border-b-2', tab === t.k ? 'border-navy-600 text-navy-600 dark:border-navy-400 dark:text-navy-400' : 'border-transparent text-ink-500')}>{t.l}</button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div><span className="text-ink-500 dark:text-ink-300">Kategória: </span><span className="text-ink-900 dark:text-white">{CATEGORY_MAP[product.subcategory]?.parentName} → {CATEGORY_MAP[product.subcategory]?.name}</span></div>
          <div><span className="text-ink-500 dark:text-ink-300">Stav: </span><span className="text-ink-900 dark:text-white">{product.status}</span></div>
          <div><span className="text-ink-500 dark:text-ink-300">Nákup. cena: </span><span className="text-ink-900 dark:text-white">{formatEUR(product.cost)}</span></div>
          <div><span className="text-ink-500 dark:text-ink-300">Marža: </span><span className="text-emerald-500 font-semibold">{(((product.price - product.cost) / product.price) * 100).toFixed(0)} %</span></div>
          <div><span className="text-ink-500 dark:text-ink-300">Min. stav: </span><span className="text-ink-900 dark:text-white">{product.minStock} ks</span></div>
          <div><span className="text-ink-500 dark:text-ink-300">Umiestnenie: </span><span className="text-ink-900 dark:text-white">{product.location}</span></div>
        </div>
      )}
      {tab === 'varianty' && (
        product.variants.length === 0 ? (
          <p className="text-sm text-ink-500 dark:text-ink-300">Produkt nemá varianty.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {product.variants.map((v) => (
              <div key={v.id} className="bg-ink-50 dark:bg-ink-800/50 border border-ink-200 dark:border-ink-700 rounded-fs p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-ink-900 dark:text-white">{v.size}</span>
                  <Badge tone={v.stock === 0 ? 'danger' : v.stock <= 2 ? 'warning' : 'success'}>{v.stock} ks</Badge>
                </div>
                <p className="text-[10px] text-ink-500 dark:text-ink-300 font-mono">{v.sku}</p>
                <p className="text-[10px] text-ink-500 dark:text-ink-300">📍 {v.location}</p>
              </div>
            ))}
          </div>
        )
      )}
      {tab === 'statistiky' && (
        <div className="text-sm space-y-2">
          <p className="text-ink-700 dark:text-ink-200">Predaj 30 dní: <strong>{product.sales30d} ks</strong></p>
          <p className="text-ink-700 dark:text-ink-200">Tržby 30 dní: <strong>{formatEUR(product.sales30d * product.price)}</strong></p>
          <p className="text-ink-700 dark:text-ink-200">Priemerný predaj: <strong>{(product.sales30d / 30).toFixed(1)} ks / deň</strong></p>
        </div>
      )}
      {tab === 'seo' && (
        <div className="text-sm space-y-2">
          <p className="text-ink-500 dark:text-ink-300">Meta title: <span className="text-ink-900 dark:text-white">{product.name} | Fightshop.sk</span></p>
          <p className="text-ink-500 dark:text-ink-300">Slug: <span className="text-navy-600 dark:text-navy-300 font-mono">/{product.slug}</span></p>
        </div>
      )}
    </div>
  );
}

function EditProductForm({ product, onSave, onCancel }: { product: Product; onSave: (p: Product) => void; onCancel: () => void }) {
  const { push } = useToast();
  const [tab, setTab] = useState<'info' | 'varianty'>('info');
  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description ?? '');
  const [brand, setBrand] = useState(product.brand);
  const [parentCat, setParentCat] = useState(product.category);
  const [subCat, setSubCat] = useState(product.subcategory);
  const [price, setPrice] = useState(String(product.price));
  const [salePrice, setSalePrice] = useState(product.salePrice != null ? String(product.salePrice) : '');
  const [cost, setCost] = useState(String(product.cost));
  const [sku, setSku] = useState(product.sku);
  const [ean, setEan] = useState(product.ean ?? '');
  const [vatRate, setVatRate] = useState(String(product.vatRate));
  const [status, setStatus] = useState<Product['status']>(product.status);
  const [stock, setStock] = useState(String(product.stock));
  const [minStock, setMinStock] = useState(String(product.minStock));
  const [location, setLocation] = useState(product.location);
  const [imageEmoji, setImageEmoji] = useState(product.imageEmoji);
  const [imageColor, setImageColor] = useState(product.imageColor);
  const [variants, setVariants] = useState<Variant[]>(product.variants.map((v) => ({ ...v })));

  const subOptions = CATEGORIES.find((c) => c.id === parentCat)?.children ?? [];

  const onParentChange = (id: string) => {
    setParentCat(id);
    const kids = CATEGORIES.find((c) => c.id === id)?.children ?? [];
    setSubCat(kids[0]?.id ?? '');
  };

  const setVariant = (i: number, patch: Partial<Variant>) =>
    setVariants((arr) => arr.map((v, idx) => (idx === i ? { ...v, ...patch } : v)));
  const addVariant = () => setVariants((arr) => [...arr, { id: '', size: '', sku: `${sku}-`, stock: 0, warehouseStock: { bratislava: 0, trnava: 0, externy: 0 } }]);
  const removeVariant = (i: number) => setVariants((arr) => arr.filter((_, idx) => idx !== i));

  const save = () => {
    if (!name.trim()) { push('Zadajte názov produktu', 'error'); return; }
    const idx = Math.max(0, PRODUCTS.findIndex((p) => p.id === product.id));
    const stockNum = Number(stock) || 0;
    const updated: Product = {
      ...product,
      name: name.trim(),
      slug: slugify(name),
      description,
      category: parentCat,
      subcategory: subCat,
      brand: brand.trim(),
      price: Number(price) || 0,
      salePrice: salePrice.trim() === '' ? undefined : Number(salePrice),
      cost: Number(cost) || 0,
      sku: sku.trim(),
      ean: ean.trim() || undefined,
      vatRate: Number(vatRate) || 0,
      status,
      stock: stockNum,
      minStock: Number(minStock) || 0,
      location,
      imageEmoji,
      imageColor,
      warehouseStock: splitStock(stockNum, idx),
      variants: variants.map((v, i) => {
        const vStock = Number(v.stock) || 0;
        return {
          ...v,
          id: v.id || `${sku}-${v.size || v.color || i}`,
          size: v.size || undefined,
          color: v.color || undefined,
          stock: vStock,
          warehouseStock: splitStock(vStock, idx + i),
        };
      }),
    };
    onSave(updated);
  };

  return (
    <div>
      {/* Header with live preview */}
      <div className="flex items-center gap-3 mb-4">
        <div className="h-14 w-14 rounded-fs-lg flex items-center justify-center text-3xl shrink-0" style={{ background: `linear-gradient(135deg, ${imageColor}, ${imageColor}cc)` }}>
          {imageEmoji}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-ink-900 dark:text-white truncate">{name || 'Bez názvu'}</p>
          <p className="text-xs text-ink-500 dark:text-ink-300 font-mono">/{slugify(name)}</p>
        </div>
      </div>

      <div className="flex border-b border-ink-200 dark:border-ink-800 mb-4">
        {[
          { k: 'info', l: 'Základné info' },
          { k: 'varianty', l: `Varianty & sklad (${variants.length})` },
        ].map((t) => (
          <button key={t.k} onClick={() => setTab(t.k as never)} className={cn('px-3 py-2 -mb-px text-sm font-medium border-b-2', tab === t.k ? 'border-navy-600 text-navy-600 dark:border-navy-400 dark:text-navy-400' : 'border-transparent text-ink-500')}>{t.l}</button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="label">Názov produktu</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className="label">Popis</label>
            <textarea className="input min-h-[90px]" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div>
            <label className="label">Kategória</label>
            <select className="input" value={parentCat} onChange={(e) => onParentChange(e.target.value)}>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Podkategória</label>
            <select className="input" value={subCat} onChange={(e) => setSubCat(e.target.value)} disabled={subOptions.length === 0}>
              {subOptions.length === 0 && <option value="">— bez podkategórie —</option>}
              {subOptions.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Značka</label>
            <input className="input" list="brands-list" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Vyberte alebo napíšte značku" />
            <datalist id="brands-list">
              {BRANDS.map((b) => <option key={b} value={b} />)}
            </datalist>
          </div>
          <div>
            <label className="label">Stav</label>
            <select className="input" value={status} onChange={(e) => setStatus(e.target.value as Product['status'])}>
              <option value="Aktívny">Aktívny</option>
              <option value="Skrytý">Skrytý</option>
              <option value="Výpredaj">Výpredaj</option>
              <option value="Koncept">Koncept</option>
            </select>
          </div>
          <div>
            <label className="label">Cena (€)</label>
            <input className="input" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div>
            <label className="label">Akciová cena (€)</label>
            <input className="input" type="number" step="0.01" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} placeholder="—" />
          </div>
          <div>
            <label className="label">Nákupná cena (€)</label>
            <input className="input" type="number" step="0.01" value={cost} onChange={(e) => setCost(e.target.value)} />
          </div>
          <div>
            <label className="label">DPH (%)</label>
            <select className="input" value={vatRate} onChange={(e) => setVatRate(e.target.value)}>
              <option value="20">20 %</option><option value="10">10 %</option><option value="0">0 %</option>
            </select>
          </div>
          <div>
            <label className="label">SKU</label>
            <input className="input font-mono" value={sku} onChange={(e) => setSku(e.target.value)} />
          </div>
          <div>
            <label className="label">EAN</label>
            <input className="input font-mono" value={ean} onChange={(e) => setEan(e.target.value)} />
          </div>
          <div>
            <label className="label">Sklad (ks)</label>
            <input className="input" type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
          </div>
          <div>
            <label className="label">Min. stav</label>
            <input className="input" type="number" value={minStock} onChange={(e) => setMinStock(e.target.value)} />
          </div>
          <div>
            <label className="label">Umiestnenie v sklade</label>
            <input className="input" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Ikona (emoji)</label>
              <input className="input" maxLength={4} value={imageEmoji} onChange={(e) => setImageEmoji(e.target.value)} />
            </div>
            <div>
              <label className="label">Farba</label>
              <input className="input h-[38px] p-1" type="color" value={imageColor} onChange={(e) => setImageColor(e.target.value)} />
            </div>
          </div>
        </div>
      )}

      {tab === 'varianty' && (
        <div>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-3">Upravte veľkosti/farby, SKU a skladový stav jednotlivých variantov.</p>
          <div className="space-y-2 mb-3">
            {variants.length === 0 && <p className="text-sm text-ink-400">Produkt nemá varianty.</p>}
            {variants.map((v, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input className="input flex-1" placeholder="Veľkosť / farba" value={v.size ?? v.color ?? ''} onChange={(e) => setVariant(i, { size: e.target.value })} />
                <input className="input flex-1" placeholder="SKU variantu" value={v.sku} onChange={(e) => setVariant(i, { sku: e.target.value })} />
                <input className="input w-24" type="number" placeholder="Sklad" value={v.stock || ''} onChange={(e) => setVariant(i, { stock: Number(e.target.value) || 0 })} />
                <button onClick={() => removeVariant(i)} className="p-2 text-ink-400 hover:text-red-500" title="Odstrániť variant">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <button onClick={addVariant} className="btn-secondary text-sm">
            <Plus className="h-4 w-4" /> Pridať variant
          </button>
        </div>
      )}

      <div className="flex justify-end gap-2 pt-4 mt-4 border-t border-ink-200 dark:border-ink-800">
        <button className="btn-secondary" onClick={onCancel}>Zrušiť</button>
        <button className="btn-primary" onClick={save}>
          <Save className="h-4 w-4" /> Uložiť zmeny
        </button>
      </div>
    </div>
  );
}
