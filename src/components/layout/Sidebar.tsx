import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Warehouse,
  Users,
  FileText,
  BarChart3,
  Megaphone,
  Images,
  Truck,
  UserCog,
  Settings,
  ExternalLink,
  ChevronLeft,
  ChevronDown,
  X,
  Layers,
  Shirt,
  Crown,
} from 'lucide-react';
import { Logo } from './Logo';
import { cn } from '../../lib/utils';
import { CATEGORIES } from '../../data/categories';

const CATEGORY_ICONS: Record<string, typeof Layers> = {
  'bojove-sporty': Layers,
  'octagon-muzi': Shirt,
  'octagon-zeny': Shirt,
  'octagon-deti': Shirt,
  'public-enemy': Crown,
  'vypredaj': Crown,
};

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  children?: { to: string; label: string }[];
  badge?: number;
}

const NAV: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/objednavky', label: 'Objednávky', icon: ShoppingCart, badge: 12 },
  { to: '/produkty', label: 'Produkty', icon: Package },
];

export function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const location = useLocation();
  const [skladOpen, setSkladOpen] = useState(true);

  const isActive = (to: string) => location.pathname === to || location.pathname.startsWith(to + '/');

  const content = (
    <>
      <div className="flex items-center justify-between p-4 border-b border-ink-800">
        {collapsed ? <Logo collapsed /> : <Logo />}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1 text-ink-300 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')
            }
            title={collapsed ? item.label : undefined}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="bg-brand-600/20 text-brand-400 text-[10px] font-semibold px-1.5 py-0.5 rounded-md">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}

        {/* Sklad with expandable categories */}
        <div>
          <button
            onClick={() => setSkladOpen((v) => !v)}
            className={cn(
              'nav-link w-full',
              (isActive('/sklad') || skladOpen) && 'nav-link-active',
              collapsed && 'justify-center',
            )}
            title={collapsed ? 'Sklad' : undefined}
          >
            <Warehouse className="h-5 w-5 shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left">Skladový systém</span>
                <ChevronDown className={cn('h-4 w-4 transition-transform', skladOpen && 'rotate-180')} />
              </>
            )}
          </button>
          {!collapsed && skladOpen && (
            <div className="ml-2 mt-1 space-y-0.5 border-l border-ink-800 pl-3">
              <NavLink
                to="/sklad"
                end
                className={({ isActive }) =>
                  cn(
                    'block py-1.5 px-2 rounded-md text-xs font-medium transition-colors',
                    isActive
                      ? 'text-brand-400 bg-brand-600/10'
                      : 'text-ink-400 hover:text-ink-100 hover:bg-ink-800/40',
                  )
                }
              >
                Prehľad skladu
              </NavLink>
              {CATEGORIES.map((c) => {
                const Icon = CATEGORY_ICONS[c.id] || Layers;
                return (
                  <NavLink
                    key={c.id}
                    to={`/sklad/${c.id}`}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2 py-1.5 px-2 rounded-md text-xs font-medium transition-colors',
                        isActive
                          ? 'text-brand-400 bg-brand-600/10'
                          : 'text-ink-400 hover:text-ink-100 hover:bg-ink-800/40',
                      )
                    }
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="truncate">{c.name}</span>
                  </NavLink>
                );
              })}
              <NavLink
                to="/sklad/pohyby"
                className={({ isActive }) =>
                  cn(
                    'block py-1.5 px-2 rounded-md text-xs font-medium transition-colors',
                    isActive
                      ? 'text-brand-400 bg-brand-600/10'
                      : 'text-ink-400 hover:text-ink-100 hover:bg-ink-800/40',
                  )
                }
              >
                Pohyby a inventúra
              </NavLink>
            </div>
          )}
        </div>

        <NavLink to="/zakaznici" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Zákazníci' : undefined}>
          <Users className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Zákazníci</span>}
        </NavLink>
        <NavLink to="/fakturacia" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Fakturácia' : undefined}>
          <FileText className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Fakturácia</span>}
        </NavLink>
        <NavLink to="/statistiky" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Štatistiky' : undefined}>
          <BarChart3 className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Štatistiky & reporty</span>}
        </NavLink>
        <NavLink to="/marketing" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Marketing' : undefined}>
          <Megaphone className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Marketing / Zľavy</span>}
        </NavLink>
        <NavLink to="/bannery" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Bannery' : undefined}>
          <Images className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Bannery</span>}
        </NavLink>
        <NavLink to="/doprava" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Doprava' : undefined}>
          <Truck className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Doprava & platby</span>}
        </NavLink>
        <NavLink to="/tim" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Tím' : undefined}>
          <UserCog className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Tím & používatelia</span>}
        </NavLink>
        <NavLink to="/nastavenia" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active', collapsed && 'justify-center')} title={collapsed ? 'Nastavenia' : undefined}>
          <Settings className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1">Nastavenia</span>}
        </NavLink>
      </nav>

      <div className="p-3 border-t border-ink-800 space-y-2">
        <a
          href="https://www.fightshop.sk/"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-ink-300 hover:text-white hover:bg-ink-800/60 transition-colors',
            collapsed && 'justify-center',
          )}
          title={collapsed ? 'Zobraziť eshop' : undefined}
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Zobraziť eshop</span>}
        </a>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'hidden lg:flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-ink-400 hover:text-white hover:bg-ink-800/60 transition-colors',
            collapsed && 'justify-center',
          )}
        >
          <ChevronLeft className={cn('h-4 w-4 shrink-0 transition-transform', collapsed && 'rotate-180')} />
          {!collapsed && <span>Zbaliť menu</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-ink-950/70 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 z-50 h-screen flex flex-col bg-ink-950 border-r border-ink-800 transition-all duration-300',
          collapsed ? 'w-[72px]' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        {content}
      </aside>
    </>
  );
}
