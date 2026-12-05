import { BrandLogo } from './BrandLogo';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, LockKeyhole, ShieldCheck, WifiOff } from 'lucide-react';
import { toast } from 'sonner';
import { ThemeToggle } from './ThemeToggle';
import { Button } from '@/components/ui/button';
import { useMobile } from '@/hooks/useMobile';
import { useAuth } from '@/contexts/AuthContext';
import { useOnlineStatus } from '@/components/pwa/useOnlineStatus';
import { cn } from '@/lib/utils';
import { SiteSearchTrigger } from './SiteSearch';
import { InstallAppButton } from './InstallAppButton';
import { PUBLIC_NAVIGATION, currentPublicGroup, currentPublicHref } from './publicNavigation';
import './public-navigation.css';

export function PublicHeader() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const isMobile = useMobile(1024);
  const online = useOnlineStatus();
  const { user, profile, hasAccessLevel } = useAuth();
  const isAuthenticatedStaff = Boolean(user && profile?.is_active && hasAccessLevel(1));
  const { pathname } = useLocation();
  const activeGroup = currentPublicGroup(pathname);
  const activeHref = currentPublicHref(pathname);

  useEffect(() => { setOpenDropdown(null); }, [pathname, isMobile]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (event: PointerEvent) => { if (!navRef.current?.contains(event.target as Node)) setOpenDropdown(null); };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [openDropdown]);

  return (
    <header className={cn('public-header fixed top-0 left-0 right-0 z-50', scrolled && 'is-scrolled')}>
      <div className="public-header-inner">
        <Link to="/" className="public-brand" aria-label="AdoptaME — Inicio"><BrandLogo /></Link>
        {!isMobile && <nav ref={navRef} className="public-desktop-nav" aria-label="Navegación principal">
          {PUBLIC_NAVIGATION.map((item) => <div key={item.id} className="public-nav-group" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenDropdown(null); }} onKeyDown={(event) => {
            if (event.key === 'Escape') { setOpenDropdown(null); event.currentTarget.querySelector<HTMLButtonElement>('button')?.focus(); }
          }}>
            {item.children ? <>
              <button type="button" className={cn('public-nav-link', activeGroup === item.id && 'is-active')} aria-expanded={openDropdown === item.id} aria-controls={`public-submenu-${item.id}`} onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}>
                <item.icon aria-hidden="true" /><span>{item.label}</span><ChevronDown aria-hidden="true" className={cn('public-nav-chevron', openDropdown === item.id && 'is-open')} />
              </button>
              {openDropdown === item.id && <div id={`public-submenu-${item.id}`} className="public-submenu">
                <p className="public-submenu-heading">{item.label}</p><p className="public-submenu-description">{item.description}</p>
                <ul>{item.children.map((child) => <li key={child.href} data-depth={child.depth}><Link to={child.href} aria-current={activeHref === child.href ? 'page' : undefined} onClick={() => setOpenDropdown(null)}>{child.label}</Link></li>)}</ul>
              </div>}
            </> : <Link to={item.href} aria-current={activeHref === item.href ? 'page' : undefined} className={cn('public-nav-link', activeGroup === item.id && 'is-active')}><item.icon aria-hidden="true" /><span>{item.label}</span></Link>}
          </div>)}
        </nav>}
        <div className="public-header-actions flex items-center gap-1.5 shrink-0">
          <SiteSearchTrigger /><InstallAppButton />
          {online ? <Button size="sm" variant={isAuthenticatedStaff ? 'default' : 'outline'} asChild className="px-2 sm:px-3"><Link to={isAuthenticatedStaff ? '/admin' : '/admin/login'} aria-label={isAuthenticatedStaff ? 'Abrir Panel Admin' : 'Iniciar sesión en Admin'}>{isAuthenticatedStaff ? <ShieldCheck className="h-4 w-4 sm:mr-1.5" aria-hidden="true" /> : <LockKeyhole className="h-4 w-4 sm:mr-1.5" aria-hidden="true" />}<span className="hidden sm:inline">{isAuthenticatedStaff ? 'Panel Admin' : 'Admin'}</span></Link></Button> : <Button type="button" size="sm" variant="outline" aria-label="Panel Admin (requiere conexión a internet)" onClick={() => toast('El panel Admin necesita conexión a internet', { description: 'Se activará automáticamente cuando el teléfono vuelva a conectarse.' })} className="px-2 sm:px-3 opacity-60"><WifiOff className="h-4 w-4 sm:mr-1.5" aria-hidden="true" /><span className="hidden sm:inline">Admin</span></Button>}
          <ThemeToggle />
          {!isMobile && <Button variant="warm" size="sm" asChild className="public-donate-button"><Link to="/donaciones" aria-label="Donar"><Heart className="h-4 w-4" aria-hidden="true" /><span>Donar</span></Link></Button>}
          {isMobile && <span className="sr-only">La navegación principal está en la barra inferior</span>}
        </div>
      </div>
    </header>
  );
}
