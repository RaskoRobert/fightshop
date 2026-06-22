import { useState, useMemo } from 'react';
import {
  Plus, Pencil, Trash2, ArrowUp, ArrowDown, Eye, MousePointerClick,
  Images, ExternalLink, CalendarRange, Power, Upload,
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { BANNERS } from '../data/banners';
import type { Banner, BannerStatus } from '../types';
import { formatDate, formatNumber } from '../lib/utils';
import { useToast } from '../context/ToastContext';

const POSITIONS = ['Hero – hlavný slider', 'Sekundárny pruh', 'Bočný banner', 'Pätička'];

const GRADIENTS = [
  { name: 'Fight red', value: 'linear-gradient(135deg, #D32D2A 0%, #7a0a0a 100%)' },
  { name: 'Ink black', value: 'linear-gradient(135deg, #1a1a1a 0%, #3a3a3a 100%)' },
  { name: 'Blue / teal', value: 'linear-gradient(135deg, #173A6B 0%, #0a8f8f 100%)' },
  { name: 'Emerald', value: 'linear-gradient(135deg, #0a8f4a 0%, #066b37 100%)' },
  { name: 'Purple', value: 'linear-gradient(135deg, #5a0a8f 0%, #2e0647 100%)' },
  { name: 'Amber', value: 'linear-gradient(135deg, #8f4a0a 0%, #5a2e06 100%)' },
  { name: 'Black → red', value: 'linear-gradient(135deg, #0a0a0a 0%, #D32D2A 120%)' },
];

const statusTone: Record<BannerStatus, 'success' | 'info' | 'default' | 'warning'> = {
  'Aktívny': 'success', 'Naplánovaný': 'info', 'Neaktívny': 'default', 'Ukončený': 'warning',
};

const ctr = (b: Banner) => (b.impressions > 0 ? (b.clicks / b.impressions) * 100 : 0);

type Form = Omit<Banner, 'id' | 'order' | 'impressions' | 'clicks'>;

const EMPTY_FORM: Form = {
  title: '', subtitle: '', position: POSITIONS[0], link: '',
  background: GRADIENTS[0].value, emoji: '🔥', status: 'Naplánovaný',
  startDate: '', endDate: '',
};

export function Banners() {
  const { push } = useToast();
  const [banners, setBanners] = useState<Banner[]>(BANNERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Banner | null>(null);
  const [form, setForm] = useState<Form>(EMPTY_FORM);

  const stats = useMemo(() => ({
    active: banners.filter((b) => b.status === 'Aktívny').length,
    scheduled: banners.filter((b) => b.status === 'Naplánovaný').length,
    clicks: banners.reduce((s, b) => s + b.clicks, 0),
    impressions: banners.reduce((s, b) => s + b.impressions, 0),
  }), [banners]);
  const avgCtr = stats.impressions > 0 ? (stats.clicks / stats.impressions) * 100 : 0;

  const setField = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const openNew = () => { setEditing(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (b: Banner) => {
    setEditing(b);
    setForm({ title: b.title, subtitle: b.subtitle, position: b.position, link: b.link, background: b.background, emoji: b.emoji, status: b.status, startDate: b.startDate, endDate: b.endDate });
    setModalOpen(true);
  };

  const save = () => {
    if (!form.title.trim()) { push('Zadajte názov bannera', 'error'); return; }
    if (editing) {
      setBanners((arr) => arr.map((b) => (b.id === editing.id ? { ...b, ...form } : b)));
      push('Banner upravený');
    } else {
      const id = `b-new-${banners.length + 1}`;
      const order = banners.filter((b) => b.position === form.position).length + 1;
      setBanners((arr) => [{ id, order, impressions: 0, clicks: 0, ...form }, ...arr]);
      push('Banner vytvorený');
    }
    setModalOpen(false);
  };

  const remove = (b: Banner) => {
    setBanners((arr) => arr.filter((x) => x.id !== b.id));
    push('Banner zmazaný');
  };

  const toggle = (b: Banner) => {
    const next: BannerStatus = b.status === 'Aktívny' ? 'Neaktívny' : 'Aktívny';
    setBanners((arr) => arr.map((x) => (x.id === b.id ? { ...x, status: next } : x)));
    push(next === 'Aktívny' ? 'Banner aktivovaný' : 'Banner deaktivovaný');
  };

  const move = (index: number, dir: -1 | 1) => {
    setBanners((arr) => {
      const next = [...arr];
      const target = index + dir;
      if (target < 0 || target >= next.length) return arr;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Bannery hlavnej stránky</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">
            Správa reklamných bannerov na <a href="https://www.fightshop.sk/" target="_blank" rel="noopener noreferrer" className="text-navy-600 hover:text-navy-700 dark:text-navy-300 hover:underline">fightshop.sk</a> – cca 10 bannerov ročne, spravovaných priamo z administrácie.
          </p>
        </div>
        <button onClick={openNew} className="btn-primary text-sm self-start">
          <Plus className="h-4 w-4" /> Pridať banner
        </button>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Images className="h-4 w-4 text-emerald-500" /> Aktívne bannery
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{stats.active}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <CalendarRange className="h-4 w-4 text-navy-600 dark:text-navy-400" /> Naplánované
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{stats.scheduled}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <MousePointerClick className="h-4 w-4 text-navy-600 dark:text-navy-400" /> Prekliky spolu
          </div>
          <p className="text-xl font-bold tabular-nums text-ink-900 dark:text-white">{formatNumber(stats.clicks)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Eye className="h-4 w-4 text-violet-500" /> Priemerné CTR
          </div>
          <p className="text-xl font-bold text-emerald-500">{avgCtr.toFixed(2)} %</p>
        </div>
      </div>

      {/* Banner list */}
      <div className="space-y-3">
        {banners.map((b, i) => (
          <div key={b.id} className="card p-3 flex flex-col lg:flex-row gap-4">
            {/* Preview */}
            <div
              className="relative h-28 lg:h-auto lg:w-72 shrink-0 rounded-fs overflow-hidden flex flex-col justify-center px-4 text-white"
              style={{ background: b.background }}
            >
              <span className="absolute top-2 right-3 text-3xl opacity-90">{b.emoji}</span>
              <p className="text-xs uppercase tracking-wider opacity-80">Fightshop.sk</p>
              <p className="font-bold leading-tight">{b.title}</p>
              {b.subtitle && <p className="text-xs opacity-90 mt-0.5 line-clamp-2">{b.subtitle}</p>}
            </div>

            {/* Meta */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <Badge tone={statusTone[b.status]}>{b.status}</Badge>
                <Badge tone="neutral">{b.position}</Badge>
                <span className="text-xs text-ink-400">poradie #{b.order}</span>
              </div>
              <p className="text-sm text-ink-700 dark:text-ink-200 flex items-center gap-1.5 mb-1">
                <ExternalLink className="h-3.5 w-3.5 text-ink-400" /> <code className="text-xs">{b.link}</code>
              </p>
              <p className="text-xs text-ink-500 dark:text-ink-300 flex items-center gap-1.5 mb-2">
                <CalendarRange className="h-3.5 w-3.5 text-ink-400" /> {formatDate(b.startDate)} – {formatDate(b.endDate)}
              </p>
              <div className="flex items-center gap-4 text-xs text-ink-500 dark:text-ink-300">
                <span className="inline-flex items-center gap-1 tabular-nums"><Eye className="h-3.5 w-3.5" /> {formatNumber(b.impressions)}</span>
                <span className="inline-flex items-center gap-1 tabular-nums"><MousePointerClick className="h-3.5 w-3.5" /> {formatNumber(b.clicks)}</span>
                <span className="font-medium tabular-nums text-emerald-500">CTR {ctr(b).toFixed(2)} %</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex lg:flex-col items-center justify-end gap-1 shrink-0">
              <button onClick={() => move(i, -1)} disabled={i === 0} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 disabled:opacity-30" title="Posunúť vyššie">
                <ArrowUp className="h-4 w-4" />
              </button>
              <button onClick={() => move(i, 1)} disabled={i === banners.length - 1} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 disabled:opacity-30" title="Posunúť nižšie">
                <ArrowDown className="h-4 w-4" />
              </button>
              <button onClick={() => toggle(b)} className="p-1.5 rounded-fs-sm hover:bg-amber-500/10 text-amber-600 dark:text-amber-400" title="Aktivovať / deaktivovať">
                <Power className="h-4 w-4" />
              </button>
              <button onClick={() => openEdit(b)} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500" title="Upraviť">
                <Pencil className="h-4 w-4" />
              </button>
              <button onClick={() => remove(b)} className="p-1.5 rounded-fs-sm hover:bg-red-500/10 text-red-500" title="Zmazať">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
        {banners.length === 0 && (
          <div className="card p-10 text-center text-sm text-ink-500 dark:text-ink-300">
            Žiadne bannery. Kliknite na „Pridať banner".
          </div>
        )}
      </div>

      {/* Add / edit modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Upraviť banner' : 'Nový banner'}
        description="Banner sa zobrazí na hlavnej stránke eshopu podľa zvolenej pozície a platnosti."
        size="xl"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setModalOpen(false)}>Zrušiť</button>
            <button className="btn-primary" onClick={save}>{editing ? 'Uložiť zmeny' : 'Vytvoriť banner'}</button>
          </>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Live preview */}
          <div className="md:col-span-2">
            <label className="label">Náhľad</label>
            <div
              className="relative h-28 rounded-fs overflow-hidden flex flex-col justify-center px-4 text-white"
              style={{ background: form.background }}
            >
              <span className="absolute top-2 right-3 text-3xl opacity-90">{form.emoji || '🖼️'}</span>
              <p className="text-xs uppercase tracking-wider opacity-80">Fightshop.sk</p>
              <p className="font-bold leading-tight">{form.title || 'Názov bannera'}</p>
              {form.subtitle && <p className="text-xs opacity-90 mt-0.5">{form.subtitle}</p>}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="label">Názov</label>
            <input className="input" value={form.title} onChange={(e) => setField('title', e.target.value)} placeholder="Letná akcia 2026 – až -25 %" />
          </div>
          <div className="md:col-span-2">
            <label className="label">Podnadpis</label>
            <input className="input" value={form.subtitle ?? ''} onChange={(e) => setField('subtitle', e.target.value)} placeholder="Krátky popis akcie..." />
          </div>
          <div>
            <label className="label">Pozícia</label>
            <select className="input" value={form.position} onChange={(e) => setField('position', e.target.value)}>
              {POSITIONS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Stav</label>
            <select className="input" value={form.status} onChange={(e) => setField('status', e.target.value as BannerStatus)}>
              <option>Aktívny</option><option>Naplánovaný</option><option>Neaktívny</option><option>Ukončený</option>
            </select>
          </div>
          <div>
            <label className="label">Platí od</label>
            <input className="input" type="date" value={form.startDate} onChange={(e) => setField('startDate', e.target.value)} />
          </div>
          <div>
            <label className="label">Platí do</label>
            <input className="input" type="date" value={form.endDate} onChange={(e) => setField('endDate', e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className="label">Cieľový odkaz</label>
            <input className="input font-mono text-xs" value={form.link} onChange={(e) => setField('link', e.target.value)} placeholder="/akcie/leto-2026" />
          </div>
          <div>
            <label className="label">Pozadie</label>
            <select className="input" value={form.background} onChange={(e) => setField('background', e.target.value)}>
              {GRADIENTS.map((g) => <option key={g.value} value={g.value}>{g.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Emoji / ikona</label>
            <input className="input" value={form.emoji} onChange={(e) => setField('emoji', e.target.value)} placeholder="🔥" maxLength={4} />
          </div>
          <div className="md:col-span-2">
            <label className="label">Obrázok bannera</label>
            <button type="button" onClick={() => push('Nahrávanie obrázka – demo režim', 'info')} className="btn-secondary w-full justify-center">
              <Upload className="h-4 w-4" /> Nahrať obrázok (1920 × 600 px)
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
