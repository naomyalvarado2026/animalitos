import { Component, lazy, Suspense, useEffect, useId, useState, type ReactNode, type Ref } from 'react';
import { assetUrl } from '@/lib/assets';
import { AdoptionGalleryHero } from '../AdoptionGalleryHero';
import type { Spiral3DSliderItem } from './Spiral3DSlider';

export type SpiralDogGalleryItem = Spiral3DSliderItem;

export interface SpiralDogGalleryProps {
  items: readonly SpiralDogGalleryItem[];
  ariaLabel?: string;
  className?: string;
  surfaceRef?: Ref<HTMLDivElement>;
}

const LazySpiral3DSlider = lazy(async () => {
  const module = await import('./Spiral3DSlider');
  return { default: module.Spiral3DSlider };
});

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(query.matches);
    update();
    if (query.addEventListener) query.addEventListener('change', update);
    else query.addListener(update);
    return () => {
      if (query.removeEventListener) query.removeEventListener('change', update);
      else query.removeListener(update);
    };
  }, []);

  return prefersReducedMotion;
}

function GalleryGrid({ items }: { items: readonly SpiralDogGalleryItem[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-[1.75rem] border border-dashed border-white/25 bg-white/[.06] px-6 py-10 text-center text-sm leading-relaxed text-[#f1e2ff]/75">
        La galería se actualizará cuando haya nuevos perfiles disponibles.
      </div>
    );
  }

  return (
    <AdoptionGalleryHero
      items={items.slice(0, 3)}
      fallbackSrc={items[0]?.src ?? assetUrl('/images/dog_max.jpg')}
    />
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  onError: () => void;
}

class SliderErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function SpiralDogGallery({
  items,
  ariaLabel = 'Galería de animales en adopción',
  className = '',
  surfaceRef,
}: SpiralDogGalleryProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [supports3d, setSupports3d] = useState(false);
  const [spiralSelected, setSpiralSelected] = useState(false);
  const [sliderFailed, setSliderFailed] = useState(false);
  const regionId = useId();

  useEffect(() => {
    const supported = typeof CSS !== 'undefined'
      && typeof CSS.supports === 'function'
      && CSS.supports('transform-style', 'preserve-3d');
    setSupports3d(supported);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !supports3d || sliderFailed || items.length < 3) {
      setSpiralSelected(false);
    }
  }, [items.length, prefersReducedMotion, sliderFailed, supports3d]);

  const showSpiral = spiralSelected && !prefersReducedMotion && supports3d && !sliderFailed && items.length >= 3;
  const canSelectSpiral = !prefersReducedMotion && supports3d && !sliderFailed && items.length >= 3;

  return (
    <section aria-label={ariaLabel} className={`w-full ${className}`.trim()}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold text-[#f1e2ff]/70">
          {items.length === 1 ? '1 perfil destacado' : `${items.length} perfiles destacados`}
        </p>
        {canSelectSpiral && (
          <button
            type="button"
            aria-pressed={showSpiral}
            aria-controls={regionId}
            onClick={() => setSpiralSelected((selected) => !selected)}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#ff8069]/60 bg-[#ff8069] px-4 py-2 text-sm font-extrabold text-[#17022b] shadow-sm transition-colors hover:bg-[#ff9a86] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            {showSpiral ? 'Volver a la vista inicial' : 'Activar vista en espiral'}
          </button>
        )}
      </div>

      <div id={regionId}>
        {showSpiral ? (
          <SliderErrorBoundary
            key={items.map((item) => item.href).join('|')}
            onError={() => setSliderFailed(true)}
            fallback={(
              <>
                <p role="status" className="mb-3 rounded-xl border border-[#ff8069]/35 bg-white/[.06] px-4 py-3 text-sm text-[#f1e2ff]">
                  La vista en espiral no pudo cargarse. La vista inicial sigue disponible.
                </p>
                <GalleryGrid items={items} />
              </>
            )}
          >
            <Suspense fallback={<GalleryGrid items={items} />}>
              <LazySpiral3DSlider items={items} ariaLabel={ariaLabel} surfaceRef={surfaceRef} />
            </Suspense>
          </SliderErrorBoundary>
        ) : (
          <GalleryGrid items={items} />
        )}
      </div>

      {!canSelectSpiral && prefersReducedMotion && items.length >= 3 && (
        <p role="status" className="mt-4 text-xs leading-relaxed text-[#f1e2ff]/65">
          La vista inicial permanece activa para respetar tu preferencia de movimiento reducido.
        </p>
      )}
    </section>
  );
}
