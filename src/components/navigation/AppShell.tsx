import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { MOBILE_PRIMARY_ROUTES, NAV_GROUPS, NAV_ITEMS, SETTINGS_ITEM, type NavItem } from './navItems';

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <BrandMark className="h-9 w-9 shrink-0" />
      <span className="leading-tight">
        <span className="block font-display text-[15px] font-semibold tracking-tight text-ink">AI Chess Coach</span>
        {!compact && <span className="block text-[11px] text-ink-faint">Treino estratégico local</span>}
      </span>
    </div>
  );
}

function NavItemLink({
  item,
  onNavigate,
  compact = false,
}: {
  item: NavItem;
  onNavigate?: () => void;
  compact?: boolean;
}) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      onClick={onNavigate}
      title={item.description}
      className={({ isActive }) =>
        [
          'group relative flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200',
          'focus-visible:ring-2 focus-visible:ring-sage/60 focus-visible:outline-none',
          compact ? 'flex-col gap-1 px-2 py-1.5 text-[11px]' : 'px-3 py-2',
          isActive
            ? 'bg-sage/12 text-ink shadow-[inset_0_0_0_1px_rgba(183,215,168,0.16)]'
            : 'text-ink-muted hover:bg-surface-3/60 hover:text-ink',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          {!compact && isActive && (
            <span className="absolute left-0 h-4 w-0.5 rounded-full bg-sage" aria-hidden="true" />
          )}
          <Icon
            className={`shrink-0 transition-colors ${compact ? 'h-[19px] w-[19px]' : 'h-[17px] w-[17px]'} ${
              isActive ? 'text-sage' : 'text-ink-faint group-hover:text-ink-muted'
            }`}
            aria-hidden="true"
          />
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Navegação principal" className="flex flex-col gap-5">
      {NAV_GROUPS.map((group) => (
        <div key={group.id}>
          <p className="mb-1.5 px-3 text-[10px] font-semibold tracking-[0.18em] text-ink-faint uppercase">
            {group.label}
          </p>
          <div className="flex flex-col gap-0.5">
            {NAV_ITEMS.filter((item) => item.group === group.id).map((item) => (
              <NavItemLink key={item.to} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  // Fecha o menu móvel sempre que a rota muda.
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const mobilePrimary = NAV_ITEMS.filter((item) =>
    (MOBILE_PRIMARY_ROUTES as readonly string[]).includes(item.to),
  );

  return (
    <div className="min-h-dvh">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Saltar para o conteúdo
      </a>

      {/* Barra lateral (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-surface/80 backdrop-blur-xl lg:flex">
        <div className="px-5 pt-6 pb-5">
          <Brand />
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          <NavList />
        </div>
        <div className="border-t border-line px-3 py-3">
          <NavItemLink item={SETTINGS_ITEM} />
          <p className="mt-2 flex items-center gap-2 px-3 text-[11px] text-ink-faint">
            <ShieldCheck className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            Dados só neste dispositivo
          </p>
        </div>
      </aside>

      {/* Cabeçalho (tablet / telemóvel) */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-canvas/85 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Brand compact />
        <button
          type="button"
          className="btn-icon border border-line bg-surface-2 text-ink hover:bg-surface-3"
          aria-label="Abrir menu de navegação"
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      {/* Menu lateral móvel */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu de navegação">
          <button
            type="button"
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
            aria-label="Fechar menu"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            id="mobile-drawer"
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] animate-slide-left flex-col border-r border-line bg-surface shadow-[var(--shadow-pop)]"
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-4">
              <Brand />
              <button
                type="button"
                className="btn-icon text-ink-muted hover:bg-surface-2 hover:text-ink"
                aria-label="Fechar menu"
                onClick={() => setDrawerOpen(false)}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 pb-4">
              <NavList onNavigate={() => setDrawerOpen(false)} />
            </div>
            <div className="border-t border-line px-3 py-3">
              <NavItemLink item={SETTINGS_ITEM} onNavigate={() => setDrawerOpen(false)} />
            </div>
          </div>
        </div>
      )}

      <main id="conteudo" className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0 lg:pl-64">
        <div className="mx-auto w-full max-w-[1400px] animate-fade-in px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
          <Outlet />
        </div>
      </main>

      {/* Barra de navegação inferior (telemóvel) */}
      <nav
        aria-label="Navegação rápida"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          {mobilePrimary.map((item) => (
            <NavItemLink key={item.to} item={item} compact />
          ))}
          <button
            type="button"
            className="flex flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-sage/60 focus-visible:outline-none"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir mais opções"
          >
            <Menu className="h-[19px] w-[19px] text-ink-faint" aria-hidden="true" />
            Mais
          </button>
        </div>
      </nav>
    </div>
  );
}
