import { BookOpen, Heart, HeartHandshake, House, PawPrint } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface PublicNavigationLink { label: string; href: string; depth?: 1 | 2 }
export interface PublicNavigationItem extends PublicNavigationLink {
  id: string;
  icon: LucideIcon;
  description: string;
  children?: PublicNavigationLink[];
}

/** Shared information architecture for the website and the bundled Android UI. */
export const PUBLIC_NAVIGATION: PublicNavigationItem[] = [
  { id: 'inicio', label: 'Inicio', href: '/', icon: House, description: 'Un hogar empieza con una oportunidad.' },
  { id: 'galeria', label: 'Galería - Fichas', href: '/adopta', icon: PawPrint, description: 'Conoce, elige y acompaña una nueva historia.', children: [
    { label: 'Galería - Fichas', href: '/adopta' },
    { label: 'Adopciones de la comunidad', href: '/comunidad' },
    { label: 'Proceso de adopción', href: '/como-funciona' },
    { label: 'Historias de éxito', href: '/historias-de-exito' },
  ] },
  { id: 'voluntariado', label: 'Voluntariado', href: '/voluntariado', icon: HeartHandshake, description: 'Tu tiempo también cambia vidas.' },
  { id: 'ayudar', label: 'Ayudar', href: '/donaciones', icon: Heart, description: 'Encuentra tu forma de hacer la diferencia.', children: [
    { label: 'Donaciones', href: '/donaciones' },
    { label: 'Apadrinar', href: '/apadrina' },
    { label: 'Hogar temporal', href: '/hogar-temporal' },
    { label: 'Santuario', href: '/santuario' },
    { label: 'Campañas solidarias', href: '/campanas' },
    { label: 'Tienda solidaria', href: '/tienda' },
    { label: 'Apoyo comunitario', href: '/apoyo-comunitario' },
    { label: 'Quiero apoyar', href: '/contacto/quiero-apoyar' },
  ] },
  { id: 'conocenos', label: 'Conócenos', href: '/nosotros', icon: BookOpen, description: 'Nuestra historia, nuestro trabajo y nuestras cuentas.', children: [
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Nuestra historia', href: '/nosotros/historia', depth: 1 },
    { label: 'En memoria de', href: '/en-memoria' },
    { label: 'Transparencia', href: '/transparencia' },
    { label: 'Ingresos', href: '/transparencia/ingresos', depth: 1 },
    { label: 'Ingresos por donaciones', href: '/transparencia/ingresos/donaciones', depth: 2 },
    { label: 'Ingresos por eventos', href: '/transparencia/ingresos/eventos', depth: 2 },
    { label: 'Egresos', href: '/transparencia/egresos', depth: 1 },
    { label: 'Donadores principales', href: '/donaciones/donadores-principales', depth: 1 },
    { label: 'Contacto', href: '/contacto' },
    { label: 'Recursos educativos', href: '/recursos' },
    { label: 'Preguntas frecuentes', href: '/faq' },
    { label: 'App Android y versiones', href: '/app' },
    { label: 'Privacidad', href: '/privacidad' },
  ] },
];

export const PUBLIC_NAVIGATION_LINKS = PUBLIC_NAVIGATION.flatMap((item) => item.children ?? [item]);
export const matchesPublicRoute = (pathname: string, href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
/** Prefer the most specific match, so parent and child never both claim the page. */
export function currentPublicHref(pathname: string): string | undefined {
  return PUBLIC_NAVIGATION_LINKS.filter((item) => matchesPublicRoute(pathname, item.href)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
}
export function currentPublicGroup(pathname: string): string | undefined {
  const href = currentPublicHref(pathname);
  return PUBLIC_NAVIGATION.find((item) => (item.children ?? [item]).some((child) => child.href === href))?.id;
}
