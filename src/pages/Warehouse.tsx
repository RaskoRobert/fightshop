import { useState, useMemo, Fragment } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronRight, ChevronDown, Search, Plus, Minus, Download,
  Package, AlertTriangle, Wallet, Hash, FileSpreadsheet, FileText, RefreshCcw, MapPin,
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { ProductImage } from '../components/ui/ProductImage';
import { Modal } from '../components/ui/Modal';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { PRODUCTS, getStockStatus } from '../data/products';
import { STOCK_MOVEMENTS } from '../data/movements';
import { formatEUR, formatNumber, formatDateTime, cn } from '../lib/utils';
import { useToast } from '../context/ToastContext';

function statusBadge(p: { stock: number; minStock: number }) {
  const s = getStockStatus(p);
  if (s === 'Vypredané') return <Badge tone="danger">{s}</Badge>;
  if (s === 'Nízky stav') return <Badge tone="warning">{s}</Badge>;
  return <Badge tone="success">{s}</Badge>;
}

export function Warehouse() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { push } = useToast();
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [expandedTree, setExpandedTree] = useState<Set<string>>(new Set(categoryId ? [CATEGORY_MAP[categoryId]?.parentId || ''] : ['bojove-sporty']));
  const [search, setSearch] = useState('');
  const [receiveOpen, setReceiveOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (categoryId) {
      const parent = CATEGORIES.find((c) => c.id === categoryId);
      if (parent) {
        list = list.filter((p) => p.category === parent.id);
      } else {
        list = list.filter((p) => p.subcategory === categoryId);
      }
    }
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s) || p.brand.toLowerCase().includes(s));
    }
    return list;
  }, [categoryId, search]);

  const stats = useMemo(() => {
    const value = filteredProducts.reduce((sum, p) => sum + p.stock * p.cost, 0);
    const skus = filteredProducts.length;
    const units = filteredProducts.reduce((sum, p) => sum + p.stock, 0);
    const lowStock = filteredProducts.filter((p) => p.stock <= p.minStock && p.stock > 0).length;
    const outOfStock = filteredProducts.filter((p) => p.stock === 0).length;
    return { value, skus, units, lowStock, outOfStock };
  }, [filteredProducts]);

  const categoryStats = useMemo(() => {
    const map = new Map<string, { count: number; units: number; low: number; value: number }>();
    for (const p of PRODUCTS) {
      const cur = map.get(p.subcategory) || { count: 0, units: 0, low: 0, value: 0 };
      cur.count++;
      cur.units += p.stock;
      cur.value += p.stock * p.cost;
      if (p.stock <= p.minStock) cur.low++;
      map.set(p.subcategory, cur);
    }
    return map;
  }, []);

  const parentCategoryStats = useMemo(() => {
    const map = new Map<string, { count: number; units: number; low: number; value: number }>();
    for (const p of PRODUCTS) {
      const cur = map.get(p.category) || { count: 0, units: 0, low: 0, value: 0 };
      cur.count++;
      cur.units += p.stock;
      cur.value += p.stock * p.cost;
      if (p.stock <= p.minStock) cur.low++;
      map.set(p.category, cur);
    }
    return map;
  }, []);

  const toggleTree = (id: string) => {
    const next = new Set(expandedTree);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedTree(next);
  };

  const toggleRow = (id: string) => {
    const next = new Set(expandedRows);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedRows(next);
  };

  const currentTitle = categoryId
    ? (CATEGORIES.find((c) => c.id === categoryId)?.name || CATEGORY_MAP[categoryId]?.name || 'Sklad')
    : 'Prehľad skladu';

  return (
    <div className="space-y-5 max-w-[1700px]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm text-ink-500 dark:text-ink-300 mb-1">
            <Link to="/sklad" className="hover:text-brand-500">Sklad</Link>
            {categoryId && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span>{currentTitle}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white">{currentTitle}</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">
            Detailný prehľad skladových zásob, varianty a pohyby.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setReceiveOpen(true)} className="btn-primary text-sm">
            <Plus className="h-4 w-4" /> Naskladniť
          </button>
          <button onClick={() => push('Inventúra spustená – demo režim')} className="btn-secondary text-sm">
            <RefreshCcw className="h-4 w-4" /> Inventúra
          </button>
          <button onClick={() => push('Export pripravený – demo režim')} className="btn-secondary text-sm">
            <FileSpreadsheet className="h-4 w-4" /> CSV
          </button>
          <button onClick={() => push('PDF report pripravený – demo režim')} className="btn-secondary text-sm">
            <FileText className="h-4 w-4" /> PDF
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Wallet className="h-4 w-4 text-emerald-500" /> Hodnota skladu
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatEUR(stats.value)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Hash className="h-4 w-4 text-sky-500" /> Počet SKU
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatNumber(stats.skus)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Package className="h-4 w-4 text-brand-500" /> Kusov spolu
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{formatNumber(stats.units)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <AlertTriangle className="h-4 w-4 text-amber-500" /> Nízky stav
          </div>
          <p className="text-xl font-bold text-amber-500">{stats.lowStock}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <AlertTriangle className="h-4 w-4 text-red-500" /> Vypredané
          </div>
          <p className="text-xl font-bold text-red-500">{stats.outOfStock}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-5">
        {/* Tree */}
        <aside className="card p-3 self-start xl:sticky xl:top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
          <div className="px-2 py-1 mb-1">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-300">Kategórie</h3>
          </div>
          {CATEGORIES.map((parent) => {
            const expanded = expandedTree.has(parent.id);
            const pStats = parentCategoryStats.get(parent.id);
            const isParentActive = categoryId === parent.id;
            return (
              <div key={parent.id} className="mb-1">
                <button
                  onClick={() => parent.children ? toggleTree(parent.id) : navigate(`/sklad/${parent.id}`)}
                  className={cn(
                    'w-full flex items-center gap-1.5 px-2 py-1.5 rounded-md text-left text-sm font-medium hover:bg-ink-100 dark:hover:bg-ink-800/60',
                    isParentActive && 'bg-brand-50 dark:bg-brand-600/10 text-brand-600 dark:text-brand-400',
                  )}
                >
                  {parent.children ? (
                    <ChevronRight className={cn('h-3.5 w-3.5 text-ink-400 transition-transform shrink-0', expanded && 'rotate-90')} />
                  ) : <span className="w-3.5" />}
                  <span className="flex-1 truncate">{parent.name}</span>
                  {pStats && (
                    <span className="text-[10px] text-ink-400 font-normal">
                      {pStats.count}
                      {pStats.low > 0 && <span className="ml-1 px-1 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold">{pStats.low}</span>}
                    </span>
                  )}
                </button>
                {parent.children && expanded && (
                  <div className="ml-4 mt-0.5 space-y-0.5">
                    <button
                      onClick={() => navigate(`/sklad/${parent.id}`)}
                      className={cn(
                        'w-full text-left px-2 py-1 rounded text-xs hover:bg-ink-100 dark:hover:bg-ink-800/60',
                        categoryId === parent.id ? 'text-brand-500 font-medium' : 'text-ink-500 dark:text-ink-300',
                      )}
                    >
                      Všetko v kategórii
                    </button>
                    {parent.children.map((c) => {
                      const s = categoryStats.get(c.id);
                      return (
                        <button
                          key={c.id}
                          onClick={() => navigate(`/sklad/${c.id}`)}
                          className={cn(
                            'w-full flex items-center justify-between gap-2 px-2 py-1 rounded text-xs text-left hover:bg-ink-100 dark:hover:bg-ink-800/60',
                            categoryId === c.id && 'bg-brand-50 dark:bg-brand-600/10 text-brand-600 dark:text-brand-400 font-medium',
                          )}
                        >
                          <span className="truncate">{c.name}</span>
                          {s && (
                            <span className="text-[10px] text-ink-400 shrink-0 flex items-center gap-0.5">
                              {s.count}
                              {s.low > 0 && (
                                <span className="px-1 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold">{s.low}</span>
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </aside>

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-ink-200 dark:border-ink-800 flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Hľadať produkt, SKU, značku..."
                className="input pl-10"
              />
            </div>
            <span className="text-sm text-ink-500 dark:text-ink-300 hidden sm:inline">
              {filteredProducts.length} produktov
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-500 dark:text-ink-300">
              V tejto kategórii zatiaľ nie sú produkty.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                    <th className="py-3 px-4 w-10"></th>
                    <th className="py-3 px-2">Produkt</th>
                    <th className="py-3 px-2 hidden md:table-cell">SKU</th>
                    <th className="py-3 px-2 hidden lg:table-cell">Značka</th>
                    <th className="py-3 px-2 text-right">Skladom</th>
                    <th className="py-3 px-2 text-right hidden md:table-cell">Rez.</th>
                    <th className="py-3 px-2 text-right hidden md:table-cell">Min.</th>
                    <th className="py-3 px-2 hidden xl:table-cell">Umiestnenie</th>
                    <th className="py-3 px-2 text-right hidden lg:table-cell">Hodnota</th>
                    <th className="py-3 px-2">Stav</th>
                    <th className="py-3 px-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => {
                    const expanded = expandedRows.has(p.id);
                    return (
                      <Fragment key={p.id}>
                        <tr className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                          <td className="py-3 px-4">
                            {p.variants.length > 0 && (
                              <button onClick={() => toggleRow(p.id)} className="p-1 rounded hover:bg-ink-100 dark:hover:bg-ink-800">
                                {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                              </button>
                            )}
                          </td>
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-3">
                              <ProductImage color={p.imageColor} emoji={p.imageEmoji} size="sm" />
                              <div className="min-w-0">
                                <p className="font-medium text-ink-900 dark:text-white truncate max-w-xs">{p.name}</p>
                                <p className="text-xs text-ink-500 dark:text-ink-300 lg:hidden">{p.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-2 text-ink-700 dark:text-ink-200 font-mono text-xs hidden md:table-cell">{p.sku}</td>
                          <td className="py-3 px-2 text-ink-700 dark:text-ink-200 hidden lg:table-cell">{p.brand}</td>
                          <td className="py-3 px-2 text-right font-semibold text-ink-900 dark:text-white">{p.stock}</td>
                          <td className="py-3 px-2 text-right text-ink-500 dark:text-ink-300 hidden md:table-cell">{p.reserved}</td>
                          <td className="py-3 px-2 text-right text-ink-500 dark:text-ink-300 hidden md:table-cell">{p.minStock}</td>
                          <td className="py-3 px-2 hidden xl:table-cell">
                            <span className="text-xs text-ink-500 dark:text-ink-300 inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {p.location}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-right text-ink-700 dark:text-ink-200 hidden lg:table-cell">{formatEUR(p.stock * p.cost)}</td>
                          <td className="py-3 px-2">{statusBadge(p)}</td>
                          <td className="py-3 px-4 text-right">
                            <button onClick={() => push(`Naskladnenie ${p.sku} – demo`)} className="p-1.5 rounded-md hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" title="Naskladniť">
                              <Plus className="h-4 w-4" />
                            </button>
                            <button onClick={() => push(`Korekcia ${p.sku} – demo`)} className="p-1.5 rounded-md hover:bg-red-500/10 text-red-600 dark:text-red-400" title="Odpísať">
                              <Minus className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                        {expanded && p.variants.length > 0 && (
                          <tr className="bg-ink-50/50 dark:bg-ink-900/40 border-b border-ink-100 dark:border-ink-800/50">
                            <td colSpan={11} className="px-12 py-3">
                              <p className="text-xs font-medium text-ink-500 dark:text-ink-300 mb-2 uppercase tracking-wide">Varianty</p>
                              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                                {p.variants.map((v) => (
                                  <div key={v.id} className="bg-white dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg p-2.5">
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-xs font-semibold text-ink-900 dark:text-white">{v.size || v.color}</span>
                                      <Badge tone={v.stock === 0 ? 'danger' : v.stock <= 2 ? 'warning' : 'success'}>{v.stock} ks</Badge>
                                    </div>
                                    <p className="text-[10px] text-ink-500 dark:text-ink-300 font-mono mb-1">{v.sku}</p>
                                    <p className="text-[10px] text-ink-500 dark:text-ink-300 flex items-center gap-1">
                                      <MapPin className="h-2.5 w-2.5" /> {v.location}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Recent movements */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-ink-900 dark:text-white">Posledné skladové pohyby</h3>
          <Link to="/sklad/pohyby" className="text-xs text-brand-500 font-medium inline-flex items-center gap-1">
            Všetky pohyby <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800">
                <th className="py-2 px-5">Dátum</th>
                <th className="py-2 px-2">Produkt</th>
                <th className="py-2 px-2">Typ</th>
                <th className="py-2 px-2 text-right">Množstvo</th>
                <th className="py-2 px-2">Používateľ</th>
                <th className="py-2 px-5">Poznámka</th>
              </tr>
            </thead>
            <tbody>
              {STOCK_MOVEMENTS.slice(0, 6).map((m) => (
                <tr key={m.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                  <td className="py-2.5 px-5 text-ink-500 dark:text-ink-300 text-xs">{formatDateTime(m.date)}</td>
                  <td className="py-2.5 px-2 text-ink-900 dark:text-white">
                    <span className="font-medium">{m.productName}</span>
                    {m.variant && <span className="text-ink-500 dark:text-ink-300"> · {m.variant}</span>}
                  </td>
                  <td className="py-2.5 px-2">
                    <Badge tone={m.type === 'Príjem' ? 'success' : m.type === 'Výdaj' ? 'info' : m.type === 'Vrátenie' ? 'purple' : 'warning'}>{m.type}</Badge>
                  </td>
                  <td className={cn('py-2.5 px-2 text-right font-semibold', m.qty >= 0 ? 'text-emerald-500' : 'text-red-500')}>
                    {m.qty >= 0 ? '+' : ''}{m.qty}
                  </td>
                  <td className="py-2.5 px-2 text-ink-700 dark:text-ink-200">{m.user}</td>
                  <td className="py-2.5 px-5 text-ink-500 dark:text-ink-300 text-xs">{m.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receive modal */}
      <Modal
        open={receiveOpen}
        onClose={() => setReceiveOpen(false)}
        title="Naskladnenie tovaru"
        description="Príjemka tovaru na sklad. Vyplnené údaje budú zapísané do skladovej karty."
        size="lg"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setReceiveOpen(false)}>Zrušiť</button>
            <button className="btn-primary" onClick={() => { push('Príjemka uložená – demo'); setReceiveOpen(false); }}>
              <Download className="h-4 w-4" /> Uložiť príjemku
            </button>
          </>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="label">Produkt</label>
            <select className="input">
              <option>Vyberte produkt...</option>
              {PRODUCTS.slice(0, 20).map((p) => <option key={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Variant / veľkosť</label>
            <select className="input">
              <option>—</option>
              <option>S</option><option>M</option><option>L</option><option>XL</option>
            </select>
          </div>
          <div>
            <label className="label">Množstvo</label>
            <input className="input" type="number" defaultValue={10} />
          </div>
          <div>
            <label className="label">Nákupná cena (€/ks)</label>
            <input className="input" type="number" step="0.01" placeholder="0,00" />
          </div>
          <div>
            <label className="label">Dodávateľ</label>
            <input className="input" placeholder="Fairtex SK, s.r.o." />
          </div>
          <div>
            <label className="label">Číslo dodacieho listu</label>
            <input className="input" placeholder="DL-2026-0012" />
          </div>
          <div>
            <label className="label">Umiestnenie</label>
            <input className="input" placeholder="A-12-3" />
          </div>
          <div className="md:col-span-2">
            <label className="label">Poznámka</label>
            <textarea className="input min-h-[80px]" placeholder="Voliteľná poznámka..." />
          </div>
        </div>
      </Modal>
    </div>
  );
}
