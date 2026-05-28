import { useState } from 'react';
import { Truck, CreditCard, Banknote, Building2, Package, Check, Save } from 'lucide-react';
import { Toggle } from '../components/ui/Toggle';
import { Badge } from '../components/ui/Badge';
import { useToast } from '../context/ToastContext';
import { formatEUR } from '../lib/utils';

export function Shipping() {
  const { push } = useToast();
  const [dpdEnabled, setDpdEnabled] = useState(true);
  const [packetaEnabled, setPacketaEnabled] = useState(true);
  const [pickupEnabled, setPickupEnabled] = useState(true);
  const [freeThreshold, setFreeThreshold] = useState(150);

  const [cardEnabled, setCardEnabled] = useState(true);
  const [cashEnabled, setCashEnabled] = useState(true);
  const [transferEnabled, setTransferEnabled] = useState(true);

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Doprava & platby</h1>
        <p className="text-sm text-ink-500 dark:text-ink-300">Nastavenia spôsobov dopravy a platobných metód.</p>
      </div>

      {/* Free shipping threshold */}
      <div className="card p-5 bg-gradient-to-r from-brand-50 to-transparent dark:from-brand-600/10 dark:to-transparent border-brand-200 dark:border-brand-600/30">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Package className="h-10 w-10 p-2 rounded-lg bg-brand-600 text-white" />
            <div>
              <h3 className="font-semibold text-ink-900 dark:text-white">Doprava zadarmo</h3>
              <p className="text-sm text-ink-500 dark:text-ink-300">Pri nákupe nad {formatEUR(freeThreshold)} ponúkame zákazníkom dopravu zdarma.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-ink-700 dark:text-ink-200">Prah:</label>
            <input type="number" className="input w-28" value={freeThreshold} onChange={(e) => setFreeThreshold(+e.target.value)} />
            <span className="text-sm text-ink-500">€</span>
            <button onClick={() => push('Prah uložený')} className="btn-primary text-sm">Uložiť</button>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-ink-900 dark:text-white">Doprava</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-red-500/15 text-red-500 flex items-center justify-center">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 dark:text-white">DPD kuriér</h3>
                <p className="text-xs text-ink-500 dark:text-ink-300">Hlavný dopravca</p>
              </div>
            </div>
            <Toggle checked={dpdEnabled} onChange={setDpdEnabled} />
          </div>
          <p className="text-sm text-ink-700 dark:text-ink-200 mb-3">Objednaj do 13:00, doručíme nasledujúci pracovný deň.</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Cena</span><span className="font-semibold text-ink-900 dark:text-white">{formatEUR(4.5)}</span></div>
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Doručenie</span><span className="text-ink-900 dark:text-white">1 pracovný deň</span></div>
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Doprava zadarmo</span><span className="text-emerald-500 font-medium">nad {formatEUR(freeThreshold)}</span></div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 dark:text-white">Packeta</h3>
                <p className="text-xs text-ink-500 dark:text-ink-300">Výdajné miesto</p>
              </div>
            </div>
            <Toggle checked={packetaEnabled} onChange={setPacketaEnabled} />
          </div>
          <p className="text-sm text-ink-700 dark:text-ink-200 mb-3">Vyzdvihnutie na vybranom Packeta výdajnom mieste.</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Cena</span><span className="font-semibold text-ink-900 dark:text-white">{formatEUR(2.99)}</span></div>
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Doručenie</span><span className="text-ink-900 dark:text-white">1-2 pracovné dni</span></div>
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Pokrytie</span><span className="text-ink-900 dark:text-white">SK + CZ</span></div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 dark:text-white">Osobný odber</h3>
                <p className="text-xs text-ink-500 dark:text-ink-300">Bratislava</p>
              </div>
            </div>
            <Toggle checked={pickupEnabled} onChange={setPickupEnabled} />
          </div>
          <p className="text-sm text-ink-700 dark:text-ink-200 mb-3">Vyzdvihnutie v predajni Fightshop, Ivánska cesta 26, Bratislava.</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Cena</span><span className="text-emerald-500 font-semibold">Zadarmo</span></div>
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Otv. hodiny</span><span className="text-ink-900 dark:text-white">Po-Pi 10:00-18:00</span></div>
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Pripravené</span><span className="text-ink-900 dark:text-white">do 24 h</span></div>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-ink-900 dark:text-white">Platobné metódy</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-violet-500/15 text-violet-500 flex items-center justify-center">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 dark:text-white">Kartou online</h3>
                <p className="text-xs text-ink-500 dark:text-ink-300">Platobná brána</p>
              </div>
            </div>
            <Toggle checked={cardEnabled} onChange={setCardEnabled} />
          </div>
          <p className="text-sm text-ink-700 dark:text-ink-200 mb-3">Visa, Mastercard, Apple Pay, Google Pay – platba na bezpečnej platobnej bráne.</p>
          <div className="flex items-center gap-2 mb-1">
            <Badge tone="success"><Check className="h-3 w-3" /> Pripojené (GoPay)</Badge>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center">
                <Banknote className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 dark:text-white">Dobierka</h3>
                <p className="text-xs text-ink-500 dark:text-ink-300">Platba pri doručení</p>
              </div>
            </div>
            <Toggle checked={cashEnabled} onChange={setCashEnabled} />
          </div>
          <p className="text-sm text-ink-700 dark:text-ink-200 mb-3">Platba v hotovosti alebo kartou pri prevzatí balíka kuriérom DPD.</p>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-ink-500 dark:text-ink-300">Príplatok</span><span className="font-semibold text-ink-900 dark:text-white">{formatEUR(1.5)}</span></div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 dark:text-white">Bankový prevod</h3>
                <p className="text-xs text-ink-500 dark:text-ink-300">SEPA / IBAN</p>
              </div>
            </div>
            <Toggle checked={transferEnabled} onChange={setTransferEnabled} />
          </div>
          <p className="text-sm text-ink-700 dark:text-ink-200 mb-3">Klasický bankový prevod podľa údajov na faktúre.</p>
          <p className="text-xs text-ink-500 dark:text-ink-300">Tovar odosielame po pripísaní platby (zvyčajne 1-2 dni).</p>
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={() => push('Nastavenia uložené')} className="btn-primary">
          <Save className="h-4 w-4" /> Uložiť nastavenia
        </button>
      </div>
    </div>
  );
}
