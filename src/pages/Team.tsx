import { useState, useMemo } from 'react';
import { Plus, Search, Pencil, ShieldCheck, Trash2, UserX, Mail, Save, KeyRound, Check, X } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Toggle } from '../components/ui/Toggle';
import { TEAM, MODULES, PERMISSIONS, ROLE_PRESETS } from '../data/team';
import { formatDateTime, cn } from '../lib/utils';
import { useToast } from '../context/ToastContext';
import type { TeamMember, Permissions, Role } from '../types';

export function Team() {
  const { push } = useToast();
  const [members, setMembers] = useState<TeamMember[]>(TEAM);
  const [search, setSearch] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [editMember, setEditMember] = useState<TeamMember | null>(null);
  const [pwdMember, setPwdMember] = useState<TeamMember | null>(null);
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [forceChange, setForceChange] = useState(true);
  const [activeRole, setActiveRole] = useState<Role>('Administrátor');
  const [rolePerms, setRolePerms] = useState<Permissions>(ROLE_PRESETS['Administrátor']);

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

  const openPwd = (m: TeamMember) => { setPwdMember(m); setNewPwd(''); setConfirmPwd(''); setForceChange(true); };
  const savePassword = () => {
    if (!newPwd) { push('Zadajte nové heslo', 'error'); return; }
    if (newPwd !== confirmPwd) { push('Heslá sa nezhodujú', 'error'); return; }
    if (strength < 2) { push('Heslo je príliš slabé', 'error'); return; }
    push(`Heslo pre ${pwdMember?.name} bolo zmenené`);
    setPwdMember(null); setNewPwd(''); setConfirmPwd('');
  };
  const genPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    let p = '';
    for (let i = 0; i < 14; i++) p += chars[Math.floor(Math.random() * chars.length)];
    setNewPwd(p); setConfirmPwd(p);
  };

  const filtered = useMemo(() => {
    if (!search) return members;
    const s = search.toLowerCase();
    return members.filter((m) => m.name.toLowerCase().includes(s) || m.email.toLowerCase().includes(s));
  }, [members, search]);

  const onSelectRole = (r: Role) => {
    setActiveRole(r);
    setRolePerms(ROLE_PRESETS[r]);
  };

  const togglePerm = (mod: keyof Permissions, perm: keyof Permissions['objednavky']) => {
    setRolePerms((prev) => ({
      ...prev,
      [mod]: { ...prev[mod], [perm]: !prev[mod][perm] },
    }));
  };

  return (
    <div className="space-y-5 max-w-[1700px]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-ink-900 dark:text-white">Tím & používatelia</h1>
          <p className="text-sm text-ink-500 dark:text-ink-300">Spravujte členov tímu, role a detailné prístupové práva.</p>
        </div>
        <button onClick={() => setInviteOpen(true)} className="btn-primary text-sm">
          <Plus className="h-4 w-4" /> Pozvať používateľa
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Members table */}
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-ink-200 dark:border-ink-800 flex items-center justify-between gap-3">
            <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">Členovia tímu</h3>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Hľadať..." className="input pl-10" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                  <th className="py-3 px-4">Používateľ</th>
                  <th className="py-3 px-2">Rola</th>
                  <th className="py-3 px-2">Stav</th>
                  <th className="py-3 px-2 hidden md:table-cell">Posledné prihlásenie</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <tr key={m.id} className="border-b border-ink-100 dark:border-ink-800/50 table-row-hover">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-semibold" style={{ background: m.avatarColor }}>
                          {m.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium text-ink-900 dark:text-white">{m.name}</p>
                          <p className="text-xs text-ink-500 dark:text-ink-300">{m.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <Badge tone={m.role === 'Administrátor' ? 'navy' : 'default'}>{m.role}</Badge>
                    </td>
                    <td className="py-3 px-2">
                      <Badge tone={m.status === 'Aktívny' ? 'success' : m.status === 'Pozvaný' ? 'warning' : 'default'}>{m.status}</Badge>
                    </td>
                    <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden md:table-cell">
                      {m.lastLogin !== '—' ? formatDateTime(m.lastLogin) : '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => setEditMember(m)} className="p-1.5 rounded-fs-sm hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Upraviť">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => openPwd(m)} className="p-1.5 rounded-fs-sm hover:bg-navy-500/10 text-navy-600 dark:text-navy-300" title="Zmeniť heslo">
                        <KeyRound className="h-4 w-4" />
                      </button>
                      <button onClick={() => push(`${m.name} deaktivovaný – demo`)} className="p-1.5 rounded-fs-sm hover:bg-amber-500/10 text-amber-600" title="Deaktivovať">
                        <UserX className="h-4 w-4" />
                      </button>
                      <button onClick={() => { setMembers(members.filter((x) => x.id !== m.id)); push(`${m.name} zmazaný`); }} className="p-1.5 rounded-fs-sm hover:bg-red-500/10 text-red-600" title="Zmazať">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Permissions matrix */}
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-ink-200 dark:border-ink-800">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="h-5 w-5 text-navy-600 dark:text-navy-400" />
              <h3 className="font-semibold uppercase tracking-tight text-ink-900 dark:text-white">Editor permisií</h3>
            </div>
            <div className="flex flex-wrap gap-1">
              {(Object.keys(ROLE_PRESETS) as Role[]).map((r) => (
                <button
                  key={r}
                  onClick={() => onSelectRole(r)}
                  className={cn('px-2.5 py-1 rounded-fs-sm text-xs font-medium',
                    activeRole === r ? 'bg-navy-600 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-700 dark:text-ink-200 hover:bg-ink-200 dark:hover:bg-ink-700',
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-ink-500 dark:text-ink-300 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/50">
                  <th className="py-2.5 px-4 text-left">Modul</th>
                  {PERMISSIONS.map((p) => (
                    <th key={p.key} className="py-2.5 px-2 text-center">{p.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MODULES.map((m) => (
                  <tr key={m.key} className="border-b border-ink-100 dark:border-ink-800/50">
                    <td className="py-2.5 px-4 font-medium text-ink-900 dark:text-white">{m.label}</td>
                    {PERMISSIONS.map((p) => (
                      <td key={p.key} className="py-2.5 px-2 text-center">
                        <Toggle
                          checked={rolePerms[m.key][p.key]}
                          onChange={() => togglePerm(m.key, p.key)}
                          size="sm"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t border-ink-200 dark:border-ink-800 flex justify-end gap-2">
            <button onClick={() => setRolePerms(ROLE_PRESETS[activeRole])} className="btn-secondary text-sm">Obnoviť predvolené</button>
            <button onClick={() => push(`Permisie pre rolu "${activeRole}" boli uložené`)} className="btn-primary text-sm">
              <Save className="h-4 w-4" /> Uložiť zmeny
            </button>
          </div>
        </div>
      </div>

      {/* Invite modal */}
      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Pozvať používateľa" size="md"
        footer={<>
          <button className="btn-secondary" onClick={() => setInviteOpen(false)}>Zrušiť</button>
          <button className="btn-primary" onClick={() => { push('Pozvánka odoslaná'); setInviteOpen(false); }}>
            <Mail className="h-4 w-4" /> Odoslať pozvánku
          </button>
        </>}
      >
        <div className="space-y-4">
          <div><label className="label">Meno a priezvisko</label><input className="input" placeholder="Jakub Novák" /></div>
          <div><label className="label">E-mail</label><input type="email" className="input" placeholder="jakub.novak@fightshop.sk" /></div>
          <div>
            <label className="label">Rola</label>
            <select className="input">
              {(Object.keys(ROLE_PRESETS) as Role[]).map((r) => <option key={r}>{r}</option>)}
            </select>
            <p className="text-xs text-ink-500 dark:text-ink-300 mt-1">Po odoslaní pozvánky dostane používateľ email s odkazom na vytvorenie hesla.</p>
          </div>
        </div>
      </Modal>

      <Modal open={!!editMember} onClose={() => setEditMember(null)} title={`Upraviť: ${editMember?.name}`} size="md"
        footer={<>
          <button className="btn-secondary" onClick={() => setEditMember(null)}>Zrušiť</button>
          <button className="btn-primary" onClick={() => { push('Zmeny uložené'); setEditMember(null); }}>Uložiť</button>
        </>}
      >
        {editMember && (
          <div className="space-y-4">
            <div><label className="label">Meno</label><input className="input" defaultValue={editMember.name} /></div>
            <div><label className="label">E-mail</label><input className="input" defaultValue={editMember.email} /></div>
            <div>
              <label className="label">Rola</label>
              <select className="input" defaultValue={editMember.role}>
                {(Object.keys(ROLE_PRESETS) as Role[]).map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Stav</label>
              <select className="input" defaultValue={editMember.status}>
                <option>Aktívny</option><option>Pozvaný</option><option>Neaktívny</option>
              </select>
            </div>
          </div>
        )}
      </Modal>

      {/* Change password modal */}
      <Modal open={!!pwdMember} onClose={() => setPwdMember(null)} title={`Zmena hesla: ${pwdMember?.name}`} size="md"
        description="Ako administrátor môžete nastaviť nové heslo pre tohto používateľa CRM."
        footer={<>
          <button className="btn-secondary" onClick={() => setPwdMember(null)}>Zrušiť</button>
          <button className="btn-primary" onClick={savePassword}>
            <KeyRound className="h-4 w-4" /> Nastaviť heslo
          </button>
        </>}
      >
        {pwdMember && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-fs bg-ink-50 dark:bg-ink-800/50">
              <div className="h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-semibold" style={{ background: pwdMember.avatarColor }}>
                {pwdMember.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="font-medium text-ink-900 dark:text-white text-sm">{pwdMember.name}</p>
                <p className="text-xs text-ink-500 dark:text-ink-300">{pwdMember.email}</p>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label mb-0">Nové heslo</label>
                <button type="button" onClick={genPassword} className="text-xs text-navy-600 dark:text-navy-300 font-medium hover:underline">Vygenerovať</button>
              </div>
              <input className="input" type="text" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} placeholder="Zadajte nové heslo" />
              {newPwd && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className={cn('h-1 flex-1 rounded-full', i < strength ? strengthColor : 'bg-ink-200 dark:bg-ink-700')} />
                    ))}
                  </div>
                  <p className="text-xs text-ink-500 dark:text-ink-300">Sila hesla: <span className="font-medium">{strengthLabel}</span></p>
                  <ul className="mt-2 grid grid-cols-2 gap-1 text-xs">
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
              <label className="label">Potvrdiť heslo</label>
              <input className="input" type="text" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} placeholder="Zopakujte heslo" />
            </div>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={forceChange} onChange={(e) => setForceChange(e.target.checked)} className="rounded-fs-sm border-ink-300 dark:border-ink-600 text-navy-600 focus:ring-navy-500" />
              <span className="text-sm text-ink-700 dark:text-ink-200">Vyžiadať zmenu hesla pri ďalšom prihlásení</span>
            </label>
          </div>
        )}
      </Modal>
    </div>
  );
}
