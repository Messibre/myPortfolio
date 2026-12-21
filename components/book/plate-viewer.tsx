"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";
import { hasText, type Plate } from "@/lib/portfolio";

export interface SizedPlate extends Plate {
  width: number;
  height: number;
}

export function BookPlate({
  plate,
  compact = false,
  fill = false,
}: {
  plate: SizedPlate;
  compact?: boolean;
  fill?: boolean;
}) {
  const [enlarged, setEnlarged] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeLightbox = useCallback(() => {
    setEnlarged(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  if (fill) {
    return (
      <figure className="flex min-h-[200px] flex-1 flex-col gap-2 md:min-h-[120px] lg:min-h-[220px]">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setEnlarged(true)}
          aria-label={`View full image: ${plate.alt}`}
          className="group relative block min-h-0 w-full flex-1 cursor-zoom-in border border-[rgba(40,25,10,0.35)] bg-parchment-light p-1.5 shadow-[inset_0_0_12px_rgba(0,0,0,0.18)]"
        >
          <span className="relative block h-full w-full overflow-hidden">
            <Image
              src={`/plates/${plate.src}`}
              alt={plate.alt}
              fill
              sizes="(min-width: 768px) 420px, 90vw"
              className="sepia-plate object-cover object-top"
            />
          </span>
        </button>
        {hasText(plate.caption) ? (
          <figcaption className="text-center font-serif text-sm italic text-ink-muted">{plate.caption}</figcaption>
        ) : null}
        {enlarged ? <Lightbox plate={plate} onClose={closeLightbox} /> : null}
      </figure>
    );
  }

  return (
    <figure className={`flex flex-col items-center gap-2 ${compact ? "" : "mb-5"}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setEnlarged(true)}
        aria-label={`View full image: ${plate.alt}`}
        className="group relative block w-full cursor-zoom-in border border-charcoal/25 bg-parchment-light p-1.5 shadow-[inset_0_0_12px_rgba(0,0,0,0.18)]"
      >
        <Image
          src={`/plates/${plate.src}`}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          sizes="(min-width: 768px) 400px, 90vw"
          loading="lazy"
          className={`sepia-plate h-auto w-full object-cover object-top ${compact ? "max-h-24" : "max-h-[220px]"}`}
        />
      </button>
      {!compact && hasText(plate.caption) ? (
        <figcaption className="text-center font-serif text-sm italic text-ink-muted">{plate.caption}</figcaption>
      ) : null}

      {enlarged ? <Lightbox plate={plate} onClose={closeLightbox} /> : null}
    </figure>
  );
}

function Lightbox({ plate, onClose }: { plate: SizedPlate; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  /* Captured on window so the book underneath never sees these keys. */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.stopImmediatePropagation();
      } else if (e.key === "Tab") {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  const label = hasText(plate.caption) ? plate.caption : plate.alt;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[100] flex flex-col bg-background/95 text-parchment backdrop-blur-sm animate-fade-in"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <p className="truncate font-serif text-sm italic text-parchment/80">{label}</p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded border border-parchment/30 px-3 transition-colors hover:bg-parchment/10"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span className="font-serif text-sm italic">Back to book</span>
        </button>
      </div>
      <div
        className="flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-20 md:pb-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <Image
          src={`/plates/${plate.src}`}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          sizes="95vw"
          className="h-auto max-h-full w-auto max-w-full object-contain shadow-[0_25px_60px_-12px_rgba(0,0,0,0.8)]"
        />
      </div>
    </div>,
    document.body,
  );
}
