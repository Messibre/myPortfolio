"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { toRoman, type Plate } from "@/lib/portfolio";

export interface SizedPlate extends Plate {
  width: number;
  height: number;
}

function captionFor(plate: SizedPlate, index: number) {
  return `Plate ${toRoman(index + 1)}.${plate.caption ? ` ${plate.caption}` : ""}`;
}

export function PlateViewer({ plates }: { plates: SizedPlate[] }) {
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeLightbox = useCallback(() => {
    setEnlarged(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  if (plates.length === 0) return null;
  const plate = plates[index];
  const caption = captionFor(plate, index);

  return (
    <figure className="flex flex-col items-center gap-3">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setEnlarged(true)}
        className="group relative block w-full cursor-zoom-in border border-charcoal/25 bg-parchment-light p-2 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.45)]"
      >
        <Image
          src={`/plates/${plate.src}`}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          sizes="(min-width: 768px) 420px, 90vw"
          loading="lazy"
          className="sepia-plate h-auto w-full"
        />
        <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded border border-charcoal/20 bg-parchment-light/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-charcoal opacity-90 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          View full
        </span>
      </button>
      <figcaption className="text-center font-serif text-sm italic text-ink-muted">{caption}</figcaption>

      {plates.length > 1 ? (
        <div className="flex gap-1" role="group" aria-label="Choose plate">
          {plates.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Plate ${toRoman(i + 1)}`}
              aria-pressed={i === index}
              className="flex h-11 w-11 items-center justify-center"
            >
              <span
                className={`block h-2 w-2 rounded-full transition-colors ${i === index ? "bg-charcoal" : "bg-charcoal/30"}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      ) : null}

      {enlarged ? (
        <Lightbox plates={plates} index={index} onIndexChange={setIndex} onClose={closeLightbox} />
      ) : null}
    </figure>
  );
}

interface LightboxProps {
  plates: SizedPlate[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

function Lightbox({ plates, index, onIndexChange, onClose }: LightboxProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const plate = plates[index];
  const caption = captionFor(plate, index);
  const many = plates.length > 1;

  const step = useCallback(
    (delta: number) => onIndexChange((index + delta + plates.length) % plates.length),
    [index, onIndexChange, plates.length],
  );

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
        e.preventDefault();
        e.stopImmediatePropagation();
        if (many) step(e.key === "ArrowRight" ? 1 : -1);
      } else if (e.key === "Tab" && rootRef.current) {
        e.stopImmediatePropagation();
        const nodes = Array.from(rootRef.current.querySelectorAll<HTMLElement>("button"));
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !rootRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !rootRef.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [many, onClose, step]);

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      className="fixed inset-0 z-[100] flex flex-col bg-background/95 text-parchment backdrop-blur-sm animate-fade-in"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <p className="truncate font-serif text-sm italic text-parchment/80">{caption}</p>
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
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-20 md:pb-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <Image
          key={plate.src}
          src={`/plates/${plate.src}`}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          sizes="95vw"
          className="h-auto max-h-full w-auto max-w-full object-contain shadow-[0_25px_60px_-12px_rgba(0,0,0,0.8)]"
        />

        {many ? (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous plate"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-parchment/30 bg-background/70 transition-colors hover:bg-parchment/10 md:left-5"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next plate"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-parchment/30 bg-background/70 transition-colors hover:bg-parchment/10 md:right-5"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
