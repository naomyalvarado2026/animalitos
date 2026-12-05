import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChartNoAxesCombined, House, LockKeyhole, Menu, PawPrint, ShieldCheck, HeartHandshake, ShoppingBag, WifiOff } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { useOnlineStatus } from '@/components/pwa/useOnlineStatus';
import { AccessibleDialog } from '@/components/ui/AccessibleDialog';
import { cn } from '@/lib/utils';
import { PUBLIC_NAVIGATION, currentPublicGroup, currentPublicHref } from './publicNavigation';
import './public-navigation.css';

const PRIMARY_ITEMS = [
  { label: 'Inicio', fullLabel: 'Inicio', href: '/', icon: House, group: 'inicio' },
  { label: 'Galería', fullLabel: 'Galería - Fichas', href: '/adopta', icon: PawPrint, group: 'galeria' },
  { label: 'Voluntariado', fullLabel: 'Voluntariado', href: '/voluntariado', icon: HeartHandshake, group: 'voluntariado' },
  { label: 'Tienda', fullLabel: 'Tienda', href: '/tienda', icon: ShoppingBag, group: 'tienda' },
  { label: 'Transparencia', fullLabel: 'Transparencia', href: '/transparencia', icon: ChartNoAxesCombined, group: 'transparencia' },
];

export function PublicMobileNav() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const { pathname } = useLocation();
  const online = useOnlineStatus();
  const { user, profile, hasAccessLevel } = useAuth();
  const isAuthenticatedStaff = Boolean(user && profile?.is_active && hasAccessLevel(1));
  const activeHref = currentPublicHref(pathname);
  const activeGroup = currentPublicGroup(pathname);
  const primaryActiveHref = PRIMARY_ITEMS.find((item) => item.href === activeHref)?.href;

  useEffect(() => setIsMoreOpen(false), [pathname]);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => { if (desktop.matches) setIsMoreOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return <>
    <AccessibleDialog open={isMoreOpen} onClose={() => setIsMoreOpen(false)} title="Explora AdoptaME" size="wide">
      <div className="public-more-content">
        <p className="public-more-intro">Cada forma de ayudar tiene su lugar. Encuentra la tuya.</p>
        <nav aria-label="Todas las páginas" className="public-more-groups">
          {PUBLIC_NAVIGATION.map((group) => <section key={group.id} aria-labelledby={`mobile-group-${group.id}`}>
            <h3 id={`mobile-group-${group.id}`}><group.icon aria-hidden="true" />{group.label}</h3>
            <ul>{(group.children ?? [group]).map((item) => <li key={item.href} data-depth={item.depth}><Link to={item.href} aria-current={activeHref === item.href ? 'page' : undefined} onClick={() => setIsMoreOpen(false)}>{item.label}</Link></li>)}</ul>
          </section>)}
        </nav>
        {online ? <Link to={isAuthenticatedStaff ? '/admin' : '/admin/login'} onClick={() => setIsMoreOpen(false)} className="public-more-admin">{isAuthenticatedStaff ? <ShieldCheck aria-hidden="true" /> : <LockKeyhole aria-hidden="true" />}<span>{isAuthenticatedStaff ? 'Abrir panel administrativo' : 'Acceso administrativo'}</span></Link> : <button type="button" className="public-more-admin" onClick={() => toast('El panel Admin requiere internet para sincronizar.', { description: 'Se activará automáticamente cuando recuperes la conexión.' })}><WifiOff aria-hidden="true" /><span>Panel administrativo · Sin conexión</span></button>}
      </div>
    </AccessibleDialog>
    <nav className="public-mobile-dock" aria-label="Navegación móvil principal">
      {PRIMARY_ITEMS.map(({ label, fullLabel, href, icon: Icon, group }) => {
        const active = !isMoreOpen && (primaryActiveHref === href || (['galeria', 'transparencia'].includes(group) && activeGroup === group));
        return <Link key={href} to={href} aria-current={!isMoreOpen && activeHref === href ? 'page' : undefined} aria-label={fullLabel} className={cn('public-dock-item', active && 'is-active', href === '/donaciones' && 'public-dock-donate')}><span className="public-dock-icon"><Icon aria-hidden="true" strokeWidth={1.9} /></span><span className={href === '/transparencia' ? 'public-dock-label-long' : undefined}>{label}</span></Link>;
      })}
      <button type="button" aria-label="Más opciones" onClick={() => setIsMoreOpen(true)} aria-expanded={isMoreOpen} aria-haspopup="dialog" className={cn('public-dock-item', (isMoreOpen || (!primaryActiveHref && !['galeria', 'transparencia'].includes(activeGroup ?? ''))) && 'is-active')}><span className="public-dock-icon"><Menu aria-hidden="true" strokeWidth={1.9} /></span><span>Más</span></button>
    </nav>
  </>;
}
