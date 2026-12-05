import { lazy, Suspense, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, PawPrint, Sparkles } from 'lucide-react';

const InkBackground = lazy(() => import('@/components/kokonutui/ink-background'));

function InkPlaceholder() {
  return (
    <div className="grid min-h-[20rem] place-items-center rounded-2xl bg-white text-[#17022b] dark:bg-zinc-950 dark:text-[#f1e2ff]" role="status">
      <span className="text-sm font-medium">Preparando el mensaje…</span>
    </div>
  );
}

export function InkSupportSpotlight({ continueHref }: { continueHref: string }) {
  const reducedMotion = useReducedMotion();
  const [showInk, setShowInk] = useState(false);
  const canAnimate = reducedMotion === false;

  return (
    <section aria-labelledby="ink-support-title" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 overflow-hidden rounded-[2rem] border border-[#ff8069]/25 bg-[#17022b] p-5 text-[#f1e2ff] shadow-lg sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10">
        <div className="py-2">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#ff8069]">Una ayuda que deja huella</p>
          <h2 id="ink-support-title" className="max-w-lg font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            Un nuevo comienzo también puede empezar contigo.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#e0beff] sm:text-base">
            Tu aporte ayuda a sostener la alimentación, la atención y el cuidado diario de los perros rescatados.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to={continueHref} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#ff8069] px-5 text-sm font-bold text-[#17022b] transition hover:bg-[#ff9a87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8069]">
              Coordinar mi aporte <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            {canAnimate && !showInk && (
              <button type="button" onClick={() => setShowInk(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e0beff]/35 px-4 text-sm font-semibold text-[#f1e2ff] transition hover:border-[#ff8069]/70 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8069]">
                <Sparkles aria-hidden="true" className="h-4 w-4 text-[#ff8069]" />
                Ver mensaje en movimiento
              </button>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#ff8069]/25 bg-white/5">
          {showInk && canAnimate ? (
            <Suspense fallback={<InkPlaceholder />}>
              <InkBackground
                text="Un nuevo comienzo."
                accent="#ff8069"
                className="min-h-[20rem] rounded-2xl"
              >
                <div className="mx-auto max-w-sm text-balance text-center text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  El cuidado diario ayuda a cada perro a seguir hacia una vida más segura.
                </div>
              </InkBackground>
            </Suspense>
          ) : (
            <div className="grid min-h-[20rem] place-items-center bg-[radial-gradient(circle_at_center,rgba(255,128,105,0.16),transparent_44%)] px-6 text-center">
              <div>
                <PawPrint aria-hidden="true" className="mx-auto h-12 w-12 text-[#ff8069]" />
                <p className="mt-4 font-heading text-xl font-bold text-[#f1e2ff]">Cada gesto abre una oportunidad.</p>
                {canAnimate && <p className="mt-2 text-xs text-[#e0beff]">El efecto de tinta se carga solo si eliges verlo.</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
