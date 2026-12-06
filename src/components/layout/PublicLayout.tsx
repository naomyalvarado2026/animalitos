import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import { Check, X } from 'lucide-react';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { EmergencyBanner } from './EmergencyBanner';
import { PublicMobileNav } from './PublicMobileNav';
import { ScrollEnhancements } from './ScrollEnhancements';
import { RouteTransition } from '@/components/ui/RouteTransition';
import { assetUrl } from '@/lib/assets';
import { SiteSearchProvider } from './SiteSearch';
import { ANALYTICS_CONSENT_EVENT, getAnalyticsConsent, setAnalyticsConsent, trackAnimalEvent } from '@/lib/analytics';
import { OfflineStatusNotice } from '@/components/pwa/OfflineStatusNotice';
import { getPublicPage } from '@/lib/publicPages';
import { PwaAccountBar } from '@/components/pwa/PwaAccountBar';

export function PublicLayout() {
  const { pathname, hash } = useLocation();
  const [analyticsConsent, setAnalyticsConsentState] = useState<boolean | null>(() => getAnalyticsConsent());

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  useEffect(() => {
    const trackCurrentProfile = () => {
      const match = pathname.match(/^\/adopta\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/);
      if (match) trackAnimalEvent('profile_view', match[1]);
    };
    const syncConsent = () => {
      setAnalyticsConsentState(getAnalyticsConsent());
      trackCurrentProfile();
    };
    trackCurrentProfile();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, syncConsent);
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, syncConsent);
  }, [pathname]);

  const routePath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const showPageHeading = routePath !== '/' && routePath !== '/tienda';
  const seo = getPublicPage(routePath);
  useEffect(() => {
    const syncDocumentTitle = () => {
      const metaTitle = Array.from(document.head.querySelectorAll('meta[property="og:title"]'))
        .at(-1)?.getAttribute('content');
      const title = metaTitle || seo.title;
      if (document.title !== title) document.title = title;
    };
    syncDocumentTitle();
    const observer = new MutationObserver(syncDocumentTitle);
    observer.observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ['content'] });
    return () => observer.disconnect();
  }, [pathname, seo.title]);
  const canonicalPath = pathname === '/' ? '' : `${pathname.replace(/^\//, '').replace(/\/$/, '')}/`;
  return (
    <MotionConfig reducedMotion="user">
      <SiteSearchProvider>
      <div className="public-shell flex flex-col min-h-screen bg-[var(--color-background)]">
        <Helmet>
          <title>{seo.title}</title>
          <meta name="description" content={seo.description} />
          <link rel="canonical" href={`${window.location.origin}${import.meta.env.BASE_URL}${canonicalPath}`} />
          <meta property="og:title" content={seo.title} />
          <meta property="og:description" content={seo.description} />
          <meta property="og:image" content={`${window.location.origin}${assetUrl('/images/dog_max.jpg')}`} />
        </Helmet>
        <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); const main = document.getElementById('main-content'); main?.focus(); main?.scrollIntoView(); }}>Saltar al contenido principal</a>
        <ScrollEnhancements />
        <EmergencyBanner />
        <PublicHeader />
        <PwaAccountBar />
        <OfflineStatusNotice />
        <main className={`flex-1 pb-24 lg:pb-0 ${showPageHeading ? 'public-has-page-heading' : ''}`} id="main-content" tabIndex={-1}>
          {showPageHeading && <div className="public-page-heading mx-auto max-w-7xl px-5 pt-20 pb-4 sm:px-8">
            <nav aria-label="Ruta de la página" className="mb-1 flex flex-wrap items-center gap-2 text-xs text-[var(--color-muted-foreground)]">
              <Link to="/" className="rounded hover:underline focus-visible:outline-2">Inicio</Link>
              <span aria-hidden="true">/</span>
              {routePath.startsWith('/adopta/') && <><Link to="/adopta" className="hover:underline">Galería - Fichas</Link><span aria-hidden="true">/</span></>}
              {routePath.startsWith('/transparencia/') && <><Link to="/transparencia" className="hover:underline">Transparencia</Link><span aria-hidden="true">/</span></>}
              <span aria-current="page">{seo.label}</span>
            </nav>
            <p className="font-heading text-xl font-bold tracking-tight sm:text-2xl">{seo.label}</p>
          </div>}
          <RouteTransition />
        </main>
        <PublicFooter />
        <PublicMobileNav />
        {analyticsConsent === null && <div role="region" aria-label="Preferencia de métricas" className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-2xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-[var(--color-foreground)] shadow-xl lg:inset-x-5 lg:bottom-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[var(--color-muted-foreground)]">¿Nos permites contar visitas y solicitudes por perfil para mejorar la adopción? No incluimos tus datos de contacto. <Link to="/privacidad" className="font-semibold text-[var(--color-primary)] underline">Privacidad</Link></p>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => setAnalyticsConsent(false)} className="min-h-10 rounded-xl border border-[var(--color-border)] px-3 text-xs font-semibold hover:bg-[var(--color-muted)]"><X className="mr-1 inline h-3.5 w-3.5" />Ahora no</button>
              <button type="button" onClick={() => setAnalyticsConsent(true)} className="min-h-10 rounded-xl bg-[var(--color-primary)] px-3 text-xs font-semibold text-[#17022b] hover:opacity-90"><Check className="mr-1 inline h-3.5 w-3.5" />Aceptar métricas</button>
            </div>
          </div>
        </div>}
      </div>
      </SiteSearchProvider>
    </MotionConfig>
  );
}
