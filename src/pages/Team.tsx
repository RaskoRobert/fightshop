import { useState, useMemo } from 'react';
import { Plus, Search, Pencil, ShieldCheck, Trash2, UserX, Mail, Save } from 'lucide-react';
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
  const [activeRole, setActiveRole] = useState<Role>('Administrátor');
  const [rolePerms, setRolePerms] = useState<Permissions>(ROLE_PRESETS['Administrátor']);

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
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Tím & používatelia</h1>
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
            <h3 className="font-semibold text-ink-900 dark:text-white">Členovia tímu</h3>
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
                      <Badge tone={m.role === 'Administrátor' ? 'brand' : 'default'}>{m.role}</Badge>
                    </td>
                    <td className="py-3 px-2">
                      <Badge tone={m.status === 'Aktívny' ? 'success' : m.status === 'Pozvaný' ? 'warning' : 'default'}>{m.status}</Badge>
                    </td>
                    <td className="py-3 px-2 text-ink-500 dark:text-ink-300 text-xs hidden md:table-cell">
                      {m.lastLogin !== '—' ? formatDateTime(m.lastLogin) : '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => setEditMember(m)} className="p-1.5 rounded hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-500 dark:text-ink-300" title="Upraviť">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => push(`${m.name} deaktivovaný – demo`)} className="p-1.5 rounded hover:bg-amber-500/10 text-amber-600" title="Deaktivovať">
                        <UserX className="h-4 w-4" />
                      </button>
                      <button onClick={() => { setMembers(members.filter((x) => x.id !== m.id)); push(`${m.name} zmazaný`); }} className="p-1.5 rounded hover:bg-red-500/10 text-red-600" title="Zmazať">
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
              <ShieldCheck className="h-5 w-5 text-brand-500" />
              <h3 className="font-semibold text-ink-900 dark:text-white">Editor permisií</h3>
            </div>
            <div className="flex flex-wrap gap-1">
              {(Object.keys(ROLE_PRESETS) as Role[]).map((r) => (
                <button
                  key={r}
                  onClick={() => onSelectRole(r)}
                  className={cn('px-2.5 py-1 rounded-md text-xs font-medium',
                    activeRole === r ? 'bg-brand-600 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-700 dark:text-ink-200 hover:bg-ink-200 dark:hover:bg-ink-700',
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
    </div>
  );
}
