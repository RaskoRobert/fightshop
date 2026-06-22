import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, Sun, Moon, Menu, LogOut, User as UserIcon, Settings, Key, ChevronDown, ShoppingCart, Package, FileText, AlertCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { NOTIFICATIONS } from '../../data/movements';
import { cn } from '../../lib/utils';

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [notifs, setNotifs] = useState(NOTIFICATIONS);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const unreadCount = notifs.filter((n) => n.unread).length;

  const notifRoute = (type: string) =>
    type === 'order' ? '/objednavky' : type === 'stock' ? '/sklad' : type === 'invoice' ? '/fakturacia' : '/zakaznici';
  const openNotif = (n: typeof notifs[number]) => {
    setNotifs((arr) => arr.map((x) => (x.id === n.id ? { ...x, unread: false } : x)));
    setNotifOpen(false);
    push(n.title, 'info');
    navigate(notifRoute(n.type));
  };

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    push(`Hľadám: "${search}"`, 'info');
  };

  const notifIcon = (type: string) => {
    switch (type) {
      case 'order': return ShoppingCart;
      case 'stock': return Package;
      case 'invoice': return FileText;
      default: return AlertCircle;
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-ink-950/95 backdrop-blur border-b border-ink-200 dark:border-ink-800 flex items-center px-4 lg:px-6 gap-3">
      <button
        onClick={onMenu}
        className="fs-sweep lg:hidden p-2 -ml-2 text-ink-700 dark:text-ink-200 hover:text-white transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      <form onSubmit={onSearch} className="flex-1 max-w-xl relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Hľadať produkt, objednávku, zákazníka..."
          className="w-full pl-10 pr-4 py-2 rounded-fs bg-ink-100 dark:bg-ink-900 border border-transparent focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-600/25 text-sm text-ink-900 dark:text-ink-100 placeholder:text-ink-400 transition-colors"
        />
      </form>

      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={toggle}
          className="fs-sweep p-2 text-ink-700 dark:text-ink-200 hover:text-white transition-colors"
          title={theme === 'dark' ? 'Svetlý režim' : 'Tmavý režim'}
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="fs-sweep relative p-2 text-ink-700 dark:text-ink-200 hover:text-white transition-colors"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-2 w-2 bg-brand-500 rounded-full ring-2 ring-white dark:ring-ink-950" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-96 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-fs-lg shadow-card overflow-hidden animate-scale-in">
              <div className="px-4 py-3 border-b border-ink-200 dark:border-ink-800 flex items-center justify-between">
                <h4 className="font-semibold text-ink-900 dark:text-white text-sm">Notifikácie</h4>
                <span className="text-xs text-navy-600 dark:text-navy-300 font-semibold">{unreadCount} nové</span>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifs.map((n) => {
                  const Icon = notifIcon(n.type);
                  return (
                    <button
                      type="button"
                      key={n.id}
                      onClick={() => openNotif(n)}
                      className={cn(
                        'w-full text-left px-4 py-3 flex items-start gap-3 border-b border-ink-100 dark:border-ink-800/60 hover:bg-ink-50 dark:hover:bg-ink-800/40 cursor-pointer transition-colors',
                        n.unread && 'bg-navy-50/60 dark:bg-navy-600/10',
                      )}
                    >
                      <div className="mt-0.5 p-1.5 bg-ink-100 dark:bg-ink-800 text-navy-700 dark:text-ink-200">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink-900 dark:text-white">{n.title}</p>
                        <p className="text-xs text-ink-500 dark:text-ink-300 mt-0.5">{n.description}</p>
                        <p className="text-[11px] text-ink-400 mt-1">{n.time}</p>
                      </div>
                      {n.unread && <span className="h-2 w-2 bg-navy-600 shrink-0 mt-2" />}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => {
                  setNotifs((arr) => arr.map((x) => ({ ...x, unread: false })));
                  push('Všetky notifikácie sú označené ako prečítané');
                  setNotifOpen(false);
                }}
                className="w-full px-4 py-2.5 text-xs font-semibold text-navy-600 dark:text-navy-300 hover:bg-ink-50 dark:hover:bg-ink-800/50"
              >
                Označiť všetky ako prečítané
              </button>
            </div>
          )}
        </div>

        <div className="relative" ref={userRef}>
          <button
            onClick={() => setUserOpen((v) => !v)}
            className="flex items-center gap-2 p-1 pr-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            <div className={cn('h-8 w-8 rounded-full flex items-center justify-center text-white text-sm font-semibold', user?.avatarColor || 'bg-navy-600')}>
              {user?.initials || 'F'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-ink-900 dark:text-white leading-tight">{user?.name}</p>
              <p className="text-xs text-ink-500 dark:text-ink-300 leading-tight">{user?.role}</p>
            </div>
            <ChevronDown className="h-4 w-4 text-ink-400 hidden sm:block" />
          </button>
          {userOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-fs-lg shadow-card overflow-hidden animate-scale-in">
              <div className="px-4 py-3 border-b border-ink-200 dark:border-ink-800">
                <p className="text-sm font-semibold text-ink-900 dark:text-white">{user?.name}</p>
                <p className="text-xs text-ink-500 dark:text-ink-300">{user?.email}</p>
              </div>
              <div className="py-1">
                <button
                  onClick={() => { setUserOpen(false); navigate('/profil'); }}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-ink-700 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-ink-800"
                >
                  <UserIcon className="h-4 w-4" />
                  Môj profil
                </button>
                <button
                  onClick={() => { setUserOpen(false); navigate('/profil?tab=heslo'); }}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-ink-700 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-ink-800"
                >
                  <Key className="h-4 w-4" />
                  Zmena hesla
                </button>
                <button
                  onClick={() => { setUserOpen(false); navigate('/nastavenia'); }}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-ink-700 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-ink-800"
                >
                  <Settings className="h-4 w-4" />
                  Nastavenia
                </button>
              </div>
              <div className="border-t border-ink-200 dark:border-ink-800 py-1">
                <button
                  onClick={onLogout}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  Odhlásiť sa
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
