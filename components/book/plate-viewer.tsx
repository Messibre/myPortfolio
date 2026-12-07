"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { toRoman, type Plate } from "@/lib/portfolio";

export interface SizedPlate extends Plate {
  width: number;
  height: number;
}

export function PlateViewer({ plates }: { plates: SizedPlate[] }) {
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!enlarged) return;
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        setEnlarged(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [enlarged]);

  if (plates.length === 0) return null;
  const plate = plates[index];
  const caption = `Plate ${toRoman(index + 1)}.${plate.caption ? ` ${plate.caption}` : ""}`;

  return (
    <figure className="flex flex-col items-center gap-3">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setEnlarged(true)}
        className="group block w-full cursor-zoom-in border border-charcoal/25 bg-parchment-light p-2 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.45)]"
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
        <span className="sr-only">Enlarge image</span>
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
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/90 p-4 animate-fade-in"
          onClick={() => {
            setEnlarged(false);
            triggerRef.current?.focus();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded border border-parchment/30 text-parchment"
          >
            <X className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Close image</span>
          </button>
          <Image
            src={`/plates/${plate.src}`}
            alt={plate.alt}
            width={plate.width}
            height={plate.height}
            sizes="95vw"
            className="h-auto max-h-[90vh] w-auto max-w-full object-contain"
          />
        </div>
      ) : null}
    </figure>
  );
}
