"use client";

/**
 * @author: @dorianbaffier
 * @description: Lightbox Grid
 * @version: 1.0.0
 * @date: 2026-10-15
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

// Adaptación local para AdoptaME: sin imágenes de demostración, con carga
// comprobada, etiquetas en español y diálogo nativo para el manejo del foco.

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface LightboxImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

interface LoadedLightboxImage extends LightboxImage {
  width: number;
  height: number;
}

export interface LightboxGridProps {
  images: LightboxImage[];
  title: string;
  className?: string;
}

function Chevron({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5", direction === "previous" && "rotate-180")}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="m7 4.5 5.5 5.5L7 15.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function LightboxGrid({
  images,
  title,
  className,
}: LightboxGridProps) {
  const [loadedImages, setLoadedImages] = useState<LoadedLightboxImage[]>([]);
  const [isResolved, setIsResolved] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let cancelled = false;
    let pending = images.length;
    const result: (LoadedLightboxImage | undefined)[] = Array(images.length);
    const probes: HTMLImageElement[] = [];

    setLoadedImages([]);
    setIsResolved(images.length === 0);

    if (pending === 0) return;

    const settle = () => {
      pending -= 1;
      if (pending === 0 && !cancelled) {
        setLoadedImages(result.filter((image): image is LoadedLightboxImage => Boolean(image)));
        setIsResolved(true);
      }
    };

    images.forEach((candidate, index) => {
      const probe = new window.Image();
      probes.push(probe);
      probe.onload = () => {
        if (probe.naturalWidth > 0 && probe.naturalHeight > 0) {
          result[index] = {
            ...candidate,
            width: probe.naturalWidth,
            height: probe.naturalHeight,
          };
        }
        settle();
      };
      probe.onerror = settle;
      probe.src = candidate.src;
    });

    return () => {
      cancelled = true;
      probes.forEach((probe) => {
        probe.onload = null;
        probe.onerror = null;
      });
    };
  }, [images]);

  const isOpen = activeIndex !== null;
  const canShowGallery = isResolved && loadedImages.length > 0;

  useEffect(() => {
    if (!isResolved) return;
    setActiveIndex((current) => {
      if (current === null) return null;
      if (loadedImages.length === 0) return null;
      return Math.min(current, loadedImages.length - 1);
    });
  }, [isResolved, loadedImages.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus({ preventScroll: true });
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, isResolved, loadedImages]);

  if (!canShowGallery && !isOpen) return null;

  const activeImage = activeIndex === null ? null : loadedImages[activeIndex] ?? null;
  const close = () => setActiveIndex(null);
  const step = (direction: -1 | 1) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      const next = current + direction;
      return next >= 0 && next < loadedImages.length ? next : current;
    });
  };

  return (
    <>
      {canShowGallery && (
        <section aria-label={title} className={cn("w-full", className)}>
          <h2 className="mb-5 font-heading text-2xl font-extrabold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
            {title}
          </h2>
          <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3", loadedImages.length === 1 && "mx-auto max-w-3xl grid-cols-1")}>
            {loadedImages.map((image, index) => (
              <li
                className={cn(index === 0 && loadedImages.length > 1 && "sm:col-span-2 sm:row-span-2")}
                key={image.src}
              >
                <button
                  aria-label={"Ampliar foto " + (index + 1) + ": " + image.alt}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--color-muted)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] sm:aspect-square"
                  onClick={() => setActiveIndex(index)}
                  type="button"
                >
                  <img
                    alt=""
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
                    draggable={false}
                    height={image.height}
                    loading="lazy"
                    src={image.src}
                    width={image.width}
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <dialog
        key="photo-lightbox-dialog"
        aria-label={
          activeImage
            ? title + ": foto " + ((activeIndex ?? 0) + 1) + " de " + loadedImages.length
            : title + (isResolved ? ": fotos no disponibles" : ": cargando fotos")
        }
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-transparent"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={close}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
        }}
        ref={dialogRef}
        tabIndex={-1}
      >
        <div
          className="relative flex h-full w-full items-center justify-center bg-[#17022b]/95 px-3 pb-16 pt-20 sm:px-16"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-4 sm:inset-x-6 sm:top-6">
            <p className="max-w-[70vw] truncate text-sm font-semibold text-white/85">
              {activeImage?.caption || activeImage?.alt || (isResolved ? "Fotos no disponibles" : "Cargando fotos…")}
              {activeImage && activeIndex !== null && (
                <span className="sr-only">
                  {" "}Foto {activeIndex + 1} de {loadedImages.length}
                </span>
              )}
            </p>
            <button
              aria-label="Cerrar visor de fotos"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white outline-offset-2 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white motion-reduce:transition-none"
              onClick={close}
              ref={closeRef}
              type="button"
            >
              <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 20 20">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
              </svg>
            </button>
          </div>

          {activeImage && activeIndex !== null ? (
            <>
              {loadedImages.length > 1 && <button
                aria-label="Foto anterior"
                aria-disabled={activeIndex === 0 || undefined}
                className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#17022b]/75 text-white outline-offset-2 hover:bg-[#3c096c] focus-visible:outline-2 focus-visible:outline-white aria-disabled:cursor-default aria-disabled:opacity-35 sm:left-4"
                onClick={() => step(-1)}
                type="button"
              >
                <Chevron direction="previous" />
              </button>}
              <img
                alt={activeImage.alt}
                className="max-h-full max-w-full select-none object-contain"
                draggable={false}
                height={activeImage.height}
                src={activeImage.src}
                width={activeImage.width}
              />
              {loadedImages.length > 1 && <button
                aria-label="Foto siguiente"
                aria-disabled={activeIndex === loadedImages.length - 1 || undefined}
                className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#17022b]/75 text-white outline-offset-2 hover:bg-[#3c096c] focus-visible:outline-2 focus-visible:outline-white aria-disabled:cursor-default aria-disabled:opacity-35 sm:right-4"
                onClick={() => step(1)}
                type="button"
              >
                <Chevron direction="next" />
              </button>}
              {loadedImages.length > 1 && <p aria-live="polite" className="absolute bottom-6 text-sm font-semibold text-white/80">
                Foto {activeIndex + 1} de {loadedImages.length}
              </p>}
            </>
          ) : (
            <p aria-live="polite" className="text-sm font-semibold text-white/80" role="status">
              {isResolved ? "No hay fotos válidas para el visor." : "Cargando las fotos del perfil…"}
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
