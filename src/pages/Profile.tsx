import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { User, Camera, Key, Mail, Phone, Save, Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { cn } from '../lib/utils';

export function Profile() {
  const { user, updateUser } = useAuth();
  const { push } = useToast();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<'profil' | 'heslo'>(searchParams.get('tab') === 'heslo' ? 'heslo' : 'profil');

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'heslo') setTab('heslo');
  }, [searchParams]);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const onSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, email, phone, initials: name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() });
    push('Profil bol úspešne uložený');
  };

  // Password
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');

  const strength = (() => {
    let s = 0;
    if (newPwd.length >= 8) s++;
    if (/[A-Z]/.test(newPwd)) s++;
    if (/[0-9]/.test(newPwd)) s++;
    if (/[^A-Za-z0-9]/.test(newPwd)) s++;
    return s;
  })();
  const strengthLabel = ['Slabé', 'Slabé', 'Stredné', 'Dobré', 'Silné'][strength];
  const strengthColor = ['bg-red-500', 'bg-red-500', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-600'][strength];

  const onSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPwd !== confirmPwd) {
      push('Heslá sa nezhodujú', 'error');
      return;
    }
    if (strength < 2) {
      push('Heslo je príliš slabé', 'error');
      return;
    }
    push('Heslo bolo úspešne zmenené');
    setOldPwd(''); setNewPwd(''); setConfirmPwd('');
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Môj profil</h1>
        <p className="text-sm text-ink-500 dark:text-ink-300">Spravujte svoje osobné údaje a prihlasovacie heslo.</p>
      </div>

      <div className="flex border-b border-ink-200 dark:border-ink-800 mb-6">
        <button
          onClick={() => setTab('profil')}
          className={cn('px-4 py-2 -mb-px text-sm font-medium border-b-2', tab === 'profil' ? 'border-navy-600 text-navy-600 dark:text-navy-400' : 'border-transparent text-ink-500 hover:text-ink-900 dark:hover:text-white')}
        >
          <User className="h-4 w-4 inline mr-1" /> Osobné údaje
        </button>
        <button
          onClick={() => setTab('heslo')}
          className={cn('px-4 py-2 -mb-px text-sm font-medium border-b-2', tab === 'heslo' ? 'border-navy-600 text-navy-600 dark:text-navy-400' : 'border-transparent text-ink-500 hover:text-ink-900 dark:hover:text-white')}
        >
          <Key className="h-4 w-4 inline mr-1" /> Zmena hesla
        </button>
      </div>

      {tab === 'profil' && (
        <form onSubmit={onSaveProfile} className="card p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className={cn('h-20 w-20 rounded-full flex items-center justify-center text-white text-2xl font-bold', user?.avatarColor || 'bg-navy-600')}>
              {user?.initials || 'F'}
            </div>
            <div>
              <button type="button" onClick={() => push('Funkcia v demo režime')} className="btn-secondary text-sm">
                <Camera className="h-4 w-4" /> Zmeniť fotku
              </button>
              <p className="text-xs text-ink-500 dark:text-ink-300 mt-1">JPG, PNG alebo SVG, max. 2 MB</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">Meno a priezvisko</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="label">Rola</label>
              <input className="input bg-ink-50 dark:bg-ink-800" value={user?.role} disabled />
            </div>
            <div>
              <label className="label">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
                <input className="input pl-10" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label">Telefón</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
                <input className="input pl-10" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" className="btn-primary">
              <Save className="h-4 w-4" /> Uložiť zmeny
            </button>
          </div>
        </form>
      )}

      {tab === 'heslo' && (
        <form onSubmit={onSavePassword} className="card p-6 space-y-5 max-w-md">
          <div>
            <label className="label">Staré heslo</label>
            <input className="input" type="password" value={oldPwd} onChange={(e) => setOldPwd(e.target.value)} required />
          </div>
          <div>
            <label className="label">Nové heslo</label>
            <input className="input" type="password" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} required />
            {newPwd && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={cn('h-1 flex-1 rounded-full', i < strength ? strengthColor : 'bg-ink-200 dark:bg-ink-700')} />
                  ))}
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-300">Sila hesla: <span className="font-medium">{strengthLabel}</span></p>
                <ul className="mt-2 space-y-1 text-xs">
                  {[
                    { ok: newPwd.length >= 8, label: 'Aspoň 8 znakov' },
                    { ok: /[A-Z]/.test(newPwd), label: 'Veľké písmeno' },
                    { ok: /[0-9]/.test(newPwd), label: 'Číslo' },
                    { ok: /[^A-Za-z0-9]/.test(newPwd), label: 'Špeciálny znak' },
                  ].map((c) => (
                    <li key={c.label} className={cn('flex items-center gap-1', c.ok ? 'text-emerald-500' : 'text-ink-400')}>
                      {c.ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                      {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div>
            <label className="label">Potvrdiť nové heslo</label>
            <input className="input" type="password" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary">
            <Save className="h-4 w-4" /> Zmeniť heslo
          </button>
        </form>
      )}
    </div>
  );
}
