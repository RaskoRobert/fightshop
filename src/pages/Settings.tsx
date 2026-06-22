import { useState } from 'react';
import { Building2, FileText, Globe, Plug, Save, HardDrive } from 'lucide-react';
import { Toggle } from '../components/ui/Toggle';
import { Badge } from '../components/ui/Badge';
import { useToast } from '../context/ToastContext';

export function Settings() {
  const { push } = useToast();
  const [autoInvoice, setAutoInvoice] = useState(true);
  const [mPohodaSync, setMPohodaSync] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);

  const save = () => push('Nastavenia uložené');

  return (
    <div className="space-y-5 max-w-[1400px]">
      <div>
        <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Nastavenia</h1>
        <p className="text-sm text-ink-500 dark:text-ink-300">Konfigurácia firmy, fakturácie a integrácií.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-1 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-navy-600 dark:text-navy-400" /> Firemné údaje
          </h3>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-4">Informácie zobrazované na faktúrach a v zápätí emailov.</p>
          <div className="space-y-3">
            <div><label className="label">Obchodný názov</label><input className="input" defaultValue="Fightshop, s.r.o." /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">IČO</label><input className="input" defaultValue="12345678" /></div>
              <div><label className="label">DIČ</label><input className="input" defaultValue="2020123456" /></div>
            </div>
            <div><label className="label">IČ DPH</label><input className="input" defaultValue="SK2020123456" /></div>
            <div><label className="label">Adresa</label><input className="input" defaultValue="Ivánska cesta 26, 821 04 Bratislava" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">E-mail</label><input className="input" defaultValue="info@fightshop.sk" /></div>
              <div><label className="label">Telefón</label><input className="input" defaultValue="+421 948 196 192" /></div>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-1 flex items-center gap-2">
            <FileText className="h-5 w-5 text-emerald-500" /> Fakturácia
          </h3>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-4">Spôsob a automatizácia vystavovania faktúr.</p>
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50">
              <div>
                <p className="font-medium text-ink-900 dark:text-white text-sm">Automaticky vystavovať faktúry</p>
                <p className="text-xs text-ink-500 dark:text-ink-300 mt-0.5">Faktúra sa vytvorí automaticky pri zmene objednávky na „Odoslaná" alebo „Zaplatená".</p>
              </div>
              <Toggle checked={autoInvoice} onChange={setAutoInvoice} />
            </div>
            <div className="flex items-start justify-between gap-3 p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50">
              <div>
                <p className="font-medium text-ink-900 dark:text-white text-sm flex items-center gap-2">
                  Synchronizácia do mPohoda <Badge tone="success">Pripojené</Badge>
                </p>
                <p className="text-xs text-ink-500 dark:text-ink-300 mt-0.5">Vystavené faktúry sa automaticky odošlú do účtovníctva mPohoda. Posledná synchronizácia: dnes 14:32.</p>
              </div>
              <Toggle checked={mPohodaSync} onChange={setMPohodaSync} />
            </div>
            {mPohodaSync && (
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">mPohoda – IČO firmy</label><input className="input font-mono" defaultValue="12345678" /></div>
                <div><label className="label">mPohoda – API token</label><input className="input font-mono" type="password" defaultValue="mp_live_••••••••" /></div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Formát čísla faktúry</label><input className="input font-mono" defaultValue="FA2026-NNNN" /></div>
              <div><label className="label">Splatnosť (dní)</label><input className="input" type="number" defaultValue={14} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">DPH sadzba</label><select className="input"><option>20 %</option><option>10 %</option><option>0 %</option></select></div>
              <div><label className="label">Mena</label><select className="input"><option>EUR (€)</option><option>CZK</option></select></div>
            </div>
            <div><label className="label">IBAN pre prijaté platby</label><input className="input font-mono" defaultValue="SK00 0000 0000 0000 0000 0000" /></div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-1 flex items-center gap-2">
            <Globe className="h-5 w-5 text-navy-600 dark:text-navy-400" /> Lokalizácia
          </h3>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-4">Jazyk, časové pásmo a formát.</p>
          <div className="space-y-3">
            <div><label className="label">Predvolený jazyk</label><select className="input"><option>Slovenčina</option><option>Čeština</option><option>English</option></select></div>
            <div><label className="label">Časové pásmo</label><select className="input"><option>(GMT+1) Bratislava</option></select></div>
            <div className="flex items-center justify-between gap-3 p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50">
              <div>
                <p className="font-medium text-ink-900 dark:text-white text-sm">Newsletter opt-in povinný</p>
                <p className="text-xs text-ink-500 dark:text-ink-300 mt-0.5">Zákazník musí pri objednávke aktívne súhlasiť.</p>
              </div>
              <Toggle checked={newsletterOptIn} onChange={setNewsletterOptIn} />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-1 flex items-center gap-2">
            <Plug className="h-5 w-5 text-violet-500" /> Napojené kanály a integrácie
          </h3>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-4">Stav externých prepojení.</p>
          <div className="space-y-2">
            {[
              { name: 'GoPay (platobná brána)', status: 'connected' },
              { name: 'DPD Online (kuriér)', status: 'connected' },
              { name: 'Packeta API', status: 'connected' },
              { name: 'mPohoda – fakturácia & účtovníctvo', status: 'connected' },
              { name: 'Mailchimp – newsletter', status: 'connected' },
              { name: 'Heureka.sk', status: 'pending' },
              { name: 'Google Merchant Center', status: 'disconnected' },
            ].map((i) => (
              <div key={i.name} className="flex items-center justify-between p-2.5 rounded-fs bg-ink-50 dark:bg-ink-800/50">
                <span className="text-sm text-ink-900 dark:text-white">{i.name}</span>
                <Badge tone={i.status === 'connected' ? 'success' : i.status === 'pending' ? 'warning' : 'default'}>
                  {i.status === 'connected' ? 'Pripojené' : i.status === 'pending' ? 'Čaká na overenie' : 'Nepripojené'}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 lg:col-span-2">
          <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white mb-1 flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-amber-500" /> Zálohy
          </h3>
          <p className="text-sm text-ink-500 dark:text-ink-300 mb-4">Automatické zálohy dát a faktúr.</p>
          <div className="flex items-center justify-between gap-3 p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50 mb-3">
            <div>
              <p className="font-medium text-ink-900 dark:text-white text-sm">Denné zálohy zapnuté</p>
              <p className="text-xs text-ink-500 dark:text-ink-300 mt-0.5">Posledná záloha: dnes 03:00 · veľkosť 248 MB</p>
            </div>
            <Toggle checked={autoBackup} onChange={setAutoBackup} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50 text-center">
              <p className="text-xs text-ink-500 dark:text-ink-300">Záloh celkom</p>
              <p className="text-lg font-bold text-ink-900 dark:text-white">186</p>
            </div>
            <div className="p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50 text-center">
              <p className="text-xs text-ink-500 dark:text-ink-300">Uložené</p>
              <p className="text-lg font-bold text-ink-900 dark:text-white">28,4 GB</p>
            </div>
            <div className="p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50 text-center">
              <p className="text-xs text-ink-500 dark:text-ink-300">Doba uchovania</p>
              <p className="text-lg font-bold text-ink-900 dark:text-white">90 dní</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={save} className="btn-primary">
          <Save className="h-4 w-4" /> Uložiť všetky zmeny
        </button>
      </div>
    </div>
  );
}
