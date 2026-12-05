import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type Ref, type WheelEvent } from 'react';
import { ChevronLeft, ChevronRight, PawPrint } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResilientImage } from '@/components/ui/ResilientImage';

export interface Spiral3DSliderItem {
  src: string;
  alt: string;
  name: string;
  href: string;
}

export interface Spiral3DSliderProps {
  items: readonly Spiral3DSliderItem[];
  ariaLabel?: string;
  surfaceRef?: Ref<HTMLDivElement>;
}

function setRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value);
  else if (ref) ref.current = value;
}

function modulo(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function Spiral3DSlider({
  items,
  ariaLabel = 'Galería de animales en adopción',
  surfaceRef,
}: Spiral3DSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [entryAngle, setEntryAngle] = useState(0);
  const dragRef = useRef<{ pointerId: number; startX: number; startY: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const wheelTimeoutRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const currentIndex = items.length > 0 ? modulo(activeIndex, items.length) : 0;
  const activeItem = items[currentIndex];
  const offsets = items.length >= 5 ? [-2, -1, 0, 1, 2] : items.length >= 3 ? [-1, 0, 1] : [0];
  const assignSurfaceRef = useCallback((node: HTMLDivElement | null) => {
    setRef(surfaceRef, node);
  }, [surfaceRef]);

  useEffect(() => () => {
    if (wheelTimeoutRef.current !== null) window.clearTimeout(wheelTimeoutRef.current);
    if (animationFrameRef.current !== null) window.cancelAnimationFrame(animationFrameRef.current);
  }, []);

  const moveBy = useCallback((amount: number) => {
    if (items.length < 2) return;

    const direction = amount < 0 ? -1 : 1;
    setEntryAngle(direction * -24);
    setActiveIndex((current) => modulo(current + amount, items.length));

    if (animationFrameRef.current !== null) window.cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = window.requestAnimationFrame(() => {
      setEntryAngle(0);
      animationFrameRef.current = null;
    });
  }, [items.length]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture can fail when a browser cancels the gesture; the controls still work.
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) > 10 && Math.abs(deltaX) > Math.abs(deltaY)) drag.moved = true;
  };

  const finishPointer = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;

    if (drag.moved && Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY)) {
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 0);
      moveBy(deltaX < 0 ? 1 : -1);
    }
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) < 12 || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    if (wheelTimeoutRef.current !== null) return;
    moveBy(event.deltaX > 0 ? 1 : -1);
    wheelTimeoutRef.current = window.setTimeout(() => { wheelTimeoutRef.current = null; }, 360);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      moveBy(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveBy(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setEntryAngle(24);
      setActiveIndex(0);
      animationFrameRef.current = window.requestAnimationFrame(() => setEntryAngle(0));
    } else if (event.key === 'End') {
      event.preventDefault();
      setEntryAngle(-24);
      setActiveIndex(items.length - 1);
      animationFrameRef.current = window.requestAnimationFrame(() => setEntryAngle(0));
    }
  };

  if (!activeItem || items.length === 0) return null;

  return (
    <div
      ref={assignSurfaceRef}
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carrusel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative rounded-[2rem] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#ff8069]"
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {currentIndex + 1} de {items.length}: {activeItem.name}
      </p>

      <div className="@container relative mx-auto w-full max-w-[76rem] [perspective:1400px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] top-[12%] h-[68%] rounded-[50%] border border-dashed border-[#e0beff]/35 rotate-[-8deg]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-[18%] top-[20%] h-20 w-20 rounded-full bg-[#ff8069]/20 blur-3xl" />
        <div
          className={`relative z-10 grid min-h-[25rem] grid-cols-1 items-center gap-2 touch-pan-y select-none [transform-style:preserve-3d] sm:min-h-[29rem] sm:gap-3 @md:grid-cols-[23fr_42fr_23fr] ${offsets.length === 5 ? '@3xl:grid-cols-[14fr_18fr_25fr_18fr_14fr]' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          onPointerCancel={(event) => { if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null; }}
          onWheel={handleWheel}
          onClickCapture={(event) => {
            if (!suppressClickRef.current) return;
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
          }}
        >
          {offsets.map((offset) => {
            const item = items[modulo(currentIndex + offset, items.length)];
            const isActive = offset === 0;
            const isFar = Math.abs(offset) === 2;
            const visibility = isFar ? 'hidden @3xl:block' : offset === 0 ? '' : 'hidden @md:block';
            const yaw = offset === 0 ? entryAngle : offset * -12;
            const depth = offset === 0 ? 28 : Math.abs(offset) === 1 ? -8 : -42;
            const verticalOffset = Math.abs(offset) === 2 ? 30 : Math.abs(offset) === 1 ? 16 : 0;

            return (
              <div
                key={offset}
                aria-hidden={isActive ? undefined : true}
                className={`relative min-w-0 ${visibility}`}
                style={{
                  zIndex: 20 - Math.abs(offset),
                  transform: `translateY(${verticalOffset}px) rotateY(${yaw}deg) rotateZ(${offset * -0.7}deg) translateZ(${depth}px)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 460ms cubic-bezier(.2,.75,.25,1)',
                }}
              >
                {isActive ? (
                  <Link
                    to={item.href}
                    aria-label={`Conocer a ${item.name}`}
                    draggable={false}
                    className="group block overflow-hidden rounded-[1.65rem] border border-[#e0beff]/55 bg-[#fffaf7] shadow-[0_24px_70px_rgba(10,0,25,.3)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#ff8069] motion-reduce:transition-none"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#fff9f6] via-[#f7edff] to-[#f2e2ff] p-3 sm:p-4">
                      <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.3rem] border border-white/90 sm:inset-4" />
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        fallbackLabel="Imagen no disponible"
                        className="relative h-full w-full rounded-[1.1rem] object-contain"
                      />
                    </div>
                    <div className="flex min-h-[5.25rem] items-center justify-between gap-2 border-t border-[#3c096c]/10 bg-white px-3 py-3 sm:px-5">
                      <div className="min-w-0 text-left">
                        <p className="text-[0.62rem] font-bold uppercase tracking-[.14em] text-[#7e6592] sm:text-[0.68rem]">Conoce a</p>
                        <p className="mt-0.5 truncate font-heading text-lg font-extrabold text-[#17022b] sm:text-xl lg:text-2xl">{item.name}</p>
                      </div>
                      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ff8069] text-[#17022b] transition-transform group-hover:translate-x-1 motion-reduce:transition-none sm:h-10 sm:w-10">
                        <ChevronRight className="h-5 w-5" />
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div className="pointer-events-none overflow-hidden rounded-[1.35rem] border border-[#e0beff]/35 bg-[#fffaf7] p-1.5 shadow-[0_16px_40px_rgba(10,0,25,.24)] sm:p-2" aria-hidden="true">
                    <ResilientImage
                      src={item.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full rounded-[1rem] bg-gradient-to-br from-[#fff9f6] via-[#f7edff] to-[#f2e2ff] object-contain"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-4 flex max-w-[34rem] items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => moveBy(-1)}
          aria-label="Animal anterior"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/[.07] px-3 text-sm font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8069] motion-reduce:transition-none"
        >
          <ChevronLeft className="h-5 w-5" /> <span className="hidden sm:inline">Anterior</span>
        </button>
        <span className="inline-flex items-center gap-2 text-sm font-bold text-[#f1e2ff]" aria-hidden="true">
          <PawPrint className="h-4 w-4 text-[#ff8069]" />
          <span>{String(currentIndex + 1).padStart(2, '0')} <span className="text-[#f1e2ff]/50">/</span> {String(items.length).padStart(2, '0')}</span>
        </span>
        <button
          type="button"
          onClick={() => moveBy(1)}
          aria-label="Animal siguiente"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/[.07] px-3 text-sm font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8069] motion-reduce:transition-none"
        >
          <span className="hidden sm:inline">Siguiente</span> <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <p className="mx-auto mt-3 max-w-[34rem] text-center text-xs leading-relaxed text-[#f1e2ff]/65">
        Usa las flechas, desliza la tarjeta o desplázate horizontalmente para conocerlos.
      </p>
    </div>
  );
}
