import { useState } from 'react';
import { Plus, Percent, Mail, Users, TrendingUp, Tag, Trash2, Pencil, Megaphone, Send } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { COUPONS } from '../data/movements';
import { formatDate } from '../lib/utils';
import { useToast } from '../context/ToastContext';
import type { Coupon } from '../types';

interface Campaign { name: string; date: string; sent: number; opens: number; }
interface Promo { id: string; name: string; desc: string; validTo: string; items: number; }

const INITIAL_CAMPAIGNS: Campaign[] = [
  { name: 'Jarná kolekcia Octagon', date: '2026-05-20', sent: 2812, opens: 1102 },
  { name: 'Nové BJJ kimoná Fairtex', date: '2026-05-05', sent: 2784, opens: 968 },
  { name: 'Bandáže a chrániče -10 %', date: '2026-04-22', sent: 2740, opens: 1042 },
];

const INITIAL_PROMOS: Promo[] = [
  { id: 'pr-1', name: 'Letná akcia 2026', desc: 'Až -25 % na vybrané rashguardy a trenky', validTo: '2026-08-31', items: 24 },
  { id: 'pr-2', name: 'Octagon Sale', desc: '-15 % na všetky Octagon tričká a mikiny', validTo: '2026-06-30', items: 42 },
  { id: 'pr-3', name: 'Výpredaj BJJ', desc: 'Posledné kusy BJJ kimon -30 %', validTo: '2026-06-15', items: 8 },
];

const EMPTY_CAMPAIGN = { name: '', subject: '', segment: 'Všetci odberatelia', schedule: '', content: '' };
const EMPTY_COUPON = { code: '', discount: '', type: '%', validFrom: '', validTo: '', maxUses: '', status: 'Aktívny' };
const EMPTY_PROMO = { name: '', desc: '', validTo: '', items: '' };

export function Marketing() {
  const { push } = useToast();

  // Kupóny
  const [coupons, setCoupons] = useState<Coupon[]>(() => COUPONS.map((c) => ({ ...c })));
  const [couponOpen, setCouponOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [couponForm, setCouponForm] = useState(EMPTY_COUPON);
  const setCF = (k: keyof typeof EMPTY_COUPON, v: string) => setCouponForm((f) => ({ ...f, [k]: v }));

  // Akcie & výpredaj
  const [promos, setPromos] = useState<Promo[]>(INITIAL_PROMOS);
  const [promoOpen, setPromoOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promo | null>(null);
  const [promoForm, setPromoForm] = useState(EMPTY_PROMO);
  const setPF = (k: keyof typeof EMPTY_PROMO, v: string) => setPromoForm((f) => ({ ...f, [k]: v }));

  // Newsletter kampane
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [campaign, setCampaign] = useState(EMPTY_CAMPAIGN);
  const setC = (k: keyof typeof EMPTY_CAMPAIGN, v: string) => setCampaign((c) => ({ ...c, [k]: v }));

  // ── Coupon actions ──────────────────────────────────────────────────────
  const openNewCoupon = () => { setEditingCoupon(null); setCouponForm(EMPTY_COUPON); setCouponOpen(true); };
  const openEditCoupon = (c: Coupon) => {
    setEditingCoupon(c);
    setCouponForm({ code: c.code, discount: String(c.discount), type: c.type, validFrom: c.validFrom, validTo: c.validTo, maxUses: String(c.maxUses), status: c.status });
    setCouponOpen(true);
  };
  const saveCoupon = () => {
    if (!couponForm.code.trim()) { push('Zadajte kód kupónu', 'error'); return; }
    const data: Coupon = {
      id: editingCoupon?.id ?? `co-new-${Date.now()}`,
      code: couponForm.code.trim().toUpperCase(),
      discount: Number(couponForm.discount) || 0,
      type: couponForm.type as Coupon['type'],
      validFrom: couponForm.validFrom,
      validTo: couponForm.validTo,
      uses: editingCoupon?.uses ?? 0,
      maxUses: Number(couponForm.maxUses) || 0,
      status: couponForm.status as Coupon['status'],
    };
    setCoupons((arr) => (editingCoupon ? arr.map((c) => (c.id === data.id ? data : c)) : [data, ...arr]));
    push(editingCoupon ? `Kupón ${data.code} upravený` : `Kupón ${data.code} vytvorený`);
    setCouponOpen(false);
  };
  const removeCoupon = (c: Coupon) => { setCoupons((arr) => arr.filter((x) => x.id !== c.id)); push(`Kupón ${c.code} zmazaný`); };

  // ── Promo actions ───────────────────────────────────────────────────────
  const openNewPromo = () => { setEditingPromo(null); setPromoForm(EMPTY_PROMO); setPromoOpen(true); };
  const openEditPromo = (p: Promo) => {
    setEditingPromo(p);
    setPromoForm({ name: p.name, desc: p.desc, validTo: p.validTo, items: String(p.items) });
    setPromoOpen(true);
  };
  const savePromo = () => {
    if (!promoForm.name.trim()) { push('Zadajte názov akcie', 'error'); return; }
    const data: Promo = {
      id: editingPromo?.id ?? `pr-new-${Date.now()}`,
      name: promoForm.name.trim(),
      desc: promoForm.desc.trim(),
      validTo: promoForm.validTo,
      items: Number(promoForm.items) || 0,
    };
    setPromos((arr) => (editingPromo ? arr.map((p) => (p.id === data.id ? data : p)) : [data, ...arr]));
    push(editingPromo ? `Akcia „${data.name}" upravená` : `Akcia „${data.name}" pridaná`);
    setPromoOpen(false);
  };
  const removePromo = (p: Promo) => { setPromos((arr) => arr.filter((x) => x.id !== p.id)); push(`Akcia „${p.name}" zmazaná`); };

  // ── Campaign actions ────────────────────────────────────────────────────
  const createCampaign = () => {
    if (!campaign.name.trim()) { push('Zadajte názov kampane', 'error'); return; }
    if (!campaign.subject.trim()) { push('Zadajte predmet emailu', 'error'); return; }
    const date = campaign.schedule ? campaign.schedule.slice(0, 10) : new Date().toISOString().slice(0, 10);
    setCampaigns((arr) => [{ name: campaign.name, date, sent: 0, opens: 0 }, ...arr]);
    push(campaign.schedule ? `Kampaň „${campaign.name}" naplánovaná` : `Kampaň „${campaign.name}" vytvorená`);
    setCampaign(EMPTY_CAMPAIGN);
    setCampaignOpen(false);
  };

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div>
        <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Marketing / Zľavy</h1>
        <p className="text-sm text-ink-500 dark:text-ink-300">Kupóny, akcie, newsletter a kampane.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Percent className="h-4 w-4 text-navy-600 dark:text-navy-300" /> Aktívne kupóny
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{coupons.filter((c) => c.status === 'Aktívny').length}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Tag className="h-4 w-4 text-amber-500" /> Aktívnych akcií
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">{promos.length}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <Users className="h-4 w-4 text-navy-600 dark:text-navy-300" /> Odberatelia newsletteru
          </div>
          <p className="text-xl font-bold text-ink-900 dark:text-white">2 847</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300 mb-1">
            <TrendingUp className="h-4 w-4 text-emerald-500" /> Otváracia miera
          </div>
          <p className="text-xl font-bold text-emerald-500">38,4 %</p>
        </div>
      </div>

      {/* Coupons */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-ink-200 dark:border-ink-800 flex items-center justify-between">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">Zľavové kupóny</h3>
          <button onClick={openNewCoupon} className="btn-primary text-sm">
            <Plus className="h-4 w-4" /> Nový kupón
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                <th className="py-3 px-4">Kód</th>
                <th className="py-3 px-2">Zľava</th>
                <th className="py-3 px-2 hidden md:table-cell">Platnosť od</th>
                <th className="py-3 px-2 hidden md:table-cell">Platnosť do</th>
                <th className="py-3 px-2">Využité</th>
                <th className="py-3 px-2">Stav</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                  <td className="py-3 px-4">
                    <code className="px-2 py-0.5 bg-ink-100 dark:bg-ink-800 text-navy-600 dark:text-navy-300 font-mono font-semibold text-sm">{c.code}</code>
                  </td>
                  <td className="py-3 px-2 font-semibold text-ink-900 dark:text-white">{c.discount} {c.type}</td>
                  <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden md:table-cell">{c.validFrom ? formatDate(c.validFrom) : '—'}</td>
                  <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden md:table-cell">{c.validTo ? formatDate(c.validTo) : '—'}</td>
                  <td className="py-3 px-2 text-ink-700 dark:text-ink-200 tabular-nums">{c.uses} / {c.maxUses}</td>
                  <td className="py-3 px-2">
                    <Badge tone={c.status === 'Aktívny' ? 'success' : c.status === 'Vypršaný' ? 'default' : 'warning'}>{c.status}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button onClick={() => openEditCoupon(c)} className="p-1.5 hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500" title="Upraviť"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => removeCoupon(c)} className="p-1.5 hover:bg-red-500/10 text-red-500" title="Zmazať"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
              {coupons.length === 0 && (
                <tr><td colSpan={7} className="py-8 text-center text-sm text-ink-500 dark:text-ink-300">Žiadne kupóny. Kliknite na „Nový kupón".</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white flex items-center gap-2">
              <Tag className="h-5 w-5 text-amber-500" /> Aktívne akcie & výpredaj
            </h3>
            <button onClick={openNewPromo} className="btn-primary text-sm">
              <Plus className="h-4 w-4" /> Pridať akciu
            </button>
          </div>
          <div className="space-y-2.5">
            {promos.map((a) => (
              <div key={a.id} className="p-3 bg-ink-50 dark:bg-ink-800/50 border border-ink-100 dark:border-ink-700/50">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-semibold text-ink-900 dark:text-white">{a.name}</p>
                  <div className="flex items-center gap-1 shrink-0">
                    <Badge tone="warning">{a.items} produktov</Badge>
                    <button onClick={() => openEditPromo(a)} className="p-1.5 hover:bg-ink-100 dark:hover:bg-ink-700 text-ink-500" title="Upraviť"><Pencil className="h-3.5 w-3.5" /></button>
                    <button onClick={() => removePromo(a)} className="p-1.5 hover:bg-red-500/10 text-red-500" title="Zmazať"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
                <p className="text-sm text-ink-700 dark:text-ink-200">{a.desc}</p>
                <p className="text-xs text-ink-500 dark:text-ink-300 mt-1">{a.validTo ? `Platí do ${formatDate(a.validTo)}` : 'Bez termínu'}</p>
              </div>
            ))}
            {promos.length === 0 && <p className="text-sm text-ink-500 dark:text-ink-300">Žiadne akcie. Kliknite na „Pridať akciu".</p>}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white flex items-center gap-2">
              <Mail className="h-5 w-5 text-navy-600 dark:text-navy-300" /> Newsletter
            </h3>
            <button onClick={() => setCampaignOpen(true)} className="btn-primary text-sm">
              <Megaphone className="h-4 w-4" /> Vytvoriť kampaň
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-ink-50 dark:bg-ink-800/50 p-3 text-center">
              <p className="text-xs text-ink-500 dark:text-ink-300">Odberatelia</p>
              <p className="text-lg font-bold text-ink-900 dark:text-white">2 847</p>
            </div>
            <div className="bg-ink-50 dark:bg-ink-800/50 p-3 text-center">
              <p className="text-xs text-ink-500 dark:text-ink-300">Otv. miera</p>
              <p className="text-lg font-bold text-emerald-500">38,4 %</p>
            </div>
            <div className="bg-ink-50 dark:bg-ink-800/50 p-3 text-center">
              <p className="text-xs text-ink-500 dark:text-ink-300">CTR</p>
              <p className="text-lg font-bold text-navy-600 dark:text-navy-400">12,1 %</p>
            </div>
          </div>
          <p className="text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 mb-2">Posledné kampane</p>
          <div className="space-y-2">
            {campaigns.map((c) => (
              <div key={`${c.name}-${c.date}`} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-ink-900 dark:text-white">{c.name}</p>
                  <p className="text-xs text-ink-500 dark:text-ink-300">
                    {c.sent > 0 ? `Odoslané ${formatDate(c.date)} · ${c.sent} kontaktov` : `Naplánované na ${formatDate(c.date)}`}
                  </p>
                </div>
                {c.sent > 0
                  ? <p className="text-xs text-emerald-500 font-medium">{((c.opens / c.sent) * 100).toFixed(1)} % otv.</p>
                  : <Badge tone="info">Naplánovaná</Badge>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Coupon add/edit modal */}
      <Modal open={couponOpen} onClose={() => setCouponOpen(false)} title={editingCoupon ? `Upraviť kupón ${editingCoupon.code}` : 'Nový zľavový kupón'} size="md"
        footer={<>
          <button className="btn-secondary" onClick={() => setCouponOpen(false)}>Zrušiť</button>
          <button className="btn-primary" onClick={saveCoupon}>{editingCoupon ? 'Uložiť zmeny' : 'Vytvoriť'}</button>
        </>}
      >
        <div className="space-y-4">
          <div><label className="label">Kód</label><input className="input font-mono uppercase" value={couponForm.code} onChange={(e) => setCF('code', e.target.value)} placeholder="LETO15" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Zľava</label><input className="input" type="number" value={couponForm.discount} onChange={(e) => setCF('discount', e.target.value)} placeholder="15" /></div>
            <div>
              <label className="label">Typ</label>
              <select className="input" value={couponForm.type} onChange={(e) => setCF('type', e.target.value)}>
                <option value="%">% (percent)</option>
                <option value="€">€ (fixná)</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Platí od</label><input className="input" type="date" value={couponForm.validFrom} onChange={(e) => setCF('validFrom', e.target.value)} /></div>
            <div><label className="label">Platí do</label><input className="input" type="date" value={couponForm.validTo} onChange={(e) => setCF('validTo', e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Max. použití</label><input className="input" type="number" value={couponForm.maxUses} onChange={(e) => setCF('maxUses', e.target.value)} placeholder="100" /></div>
            <div>
              <label className="label">Stav</label>
              <select className="input" value={couponForm.status} onChange={(e) => setCF('status', e.target.value)}>
                <option value="Aktívny">Aktívny</option>
                <option value="Vypršaný">Vypršaný</option>
                <option value="Vyčerpaný">Vyčerpaný</option>
              </select>
            </div>
          </div>
        </div>
      </Modal>

      {/* Promo add/edit modal */}
      <Modal open={promoOpen} onClose={() => setPromoOpen(false)} title={editingPromo ? 'Upraviť akciu' : 'Nová akcia / výpredaj'} size="md"
        footer={<>
          <button className="btn-secondary" onClick={() => setPromoOpen(false)}>Zrušiť</button>
          <button className="btn-primary" onClick={savePromo}>{editingPromo ? 'Uložiť zmeny' : 'Pridať akciu'}</button>
        </>}
      >
        <div className="space-y-4">
          <div><label className="label">Názov akcie</label><input className="input" value={promoForm.name} onChange={(e) => setPF('name', e.target.value)} placeholder="Letná akcia 2026" /></div>
          <div><label className="label">Popis</label><textarea className="input min-h-[70px]" value={promoForm.desc} onChange={(e) => setPF('desc', e.target.value)} placeholder="Až -25 % na vybrané rashguardy a trenky" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Platí do</label><input className="input" type="date" value={promoForm.validTo} onChange={(e) => setPF('validTo', e.target.value)} /></div>
            <div><label className="label">Počet produktov</label><input className="input" type="number" value={promoForm.items} onChange={(e) => setPF('items', e.target.value)} placeholder="24" /></div>
          </div>
        </div>
      </Modal>

      {/* Campaign modal */}
      <Modal open={campaignOpen} onClose={() => setCampaignOpen(false)} title="Nová e-mailová kampaň" size="lg"
        description="Vytvorte alebo naplánujte newsletter pre zvolený segment odberateľov."
        footer={<>
          <button className="btn-secondary" onClick={() => setCampaignOpen(false)}>Zrušiť</button>
          <button className="btn-primary" onClick={createCampaign}>
            <Send className="h-4 w-4" /> {campaign.schedule ? 'Naplánovať' : 'Vytvoriť kampaň'}
          </button>
        </>}
      >
        <div className="space-y-4">
          <div><label className="label">Názov kampane</label><input className="input" value={campaign.name} onChange={(e) => setC('name', e.target.value)} placeholder="Letná kolekcia 2026" /></div>
          <div><label className="label">Predmet emailu</label><input className="input" value={campaign.subject} onChange={(e) => setC('subject', e.target.value)} placeholder="🔥 Nová letná kolekcia s -25 %" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Segment príjemcov</label>
              <select className="input" value={campaign.segment} onChange={(e) => setC('segment', e.target.value)}>
                <option>Všetci odberatelia</option>
                <option>VIP zákazníci</option>
                <option>Vracajúci sa</option>
                <option>Noví zákazníci</option>
                <option>Neaktívni (90+ dní)</option>
              </select>
            </div>
            <div><label className="label">Naplánovať odoslanie</label><input className="input" type="datetime-local" value={campaign.schedule} onChange={(e) => setC('schedule', e.target.value)} /></div>
          </div>
          <div><label className="label">Obsah správy</label><textarea className="input min-h-[120px]" value={campaign.content} onChange={(e) => setC('content', e.target.value)} placeholder="Text newslettera..." /></div>
          <p className="text-xs text-ink-500 dark:text-ink-300">
            {campaign.schedule ? `Kampaň bude odoslaná ${campaign.schedule.replace('T', ' ')}.` : 'Bez naplánovania sa kampaň odošle okamžite.'}
          </p>
        </div>
      </Modal>
    </div>
  );
}
