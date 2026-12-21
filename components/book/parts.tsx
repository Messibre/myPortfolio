import { BookOpen, ExternalLink, type LucideIcon } from "lucide-react";
import { hasText, nonEmpty } from "@/lib/portfolio";

const INK_BORDER = "border-[rgba(40,25,10,0.35)]";

export function BookTitle({ id, title }: { id: string; title: string }) {
  return (
    <div className="mb-4">
      <h1
        id={id}
        tabIndex={-1}
        className="text-balance font-serif text-[32px] font-bold leading-tight text-charcoal outline-none md:text-[40px]"
      >
        {title}
      </h1>
      <span className="mt-3 block h-px w-[60px] bg-charcoal/40" aria-hidden="true" />
    </div>
  );
}

export function Pitch({ text }: { text?: string }) {
  if (!hasText(text)) return null;
  return <p className="mb-4 text-pretty font-serif text-lg italic leading-relaxed text-charcoal/90">{text}</p>;
}

export function RoleLine({ parts }: { parts: (string | undefined)[] }) {
  const line = parts.filter(hasText).join(" \u00B7 ");
  if (!hasText(line)) return null;
  return <p className="mb-4 font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-ink-muted">{line}</p>;
}

export function OrnamentDivider() {
  return (
    <div className="my-5 flex items-center gap-3" aria-hidden="true">
      <span className="h-px flex-1 bg-charcoal/20" />
      <span className="h-1.5 w-1.5 rotate-45 border border-charcoal/45" />
      <span className="h-px flex-1 bg-charcoal/20" />
    </div>
  );
}

export function AwardPills({ badges }: { badges?: string[] }) {
  const list = nonEmpty(badges);
  if (list.length === 0) return null;
  return (
    <ul className="mb-5 flex flex-wrap gap-2" aria-label="Awards">
      {list.map((badge) => (
        <li
          key={badge}
          className="flex items-center gap-1.5 rounded-full border border-gold px-3 py-1 font-mono text-[11px] uppercase leading-tight tracking-[0.12em] text-charcoal"
        >
          <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
          {badge}
        </li>
      ))}
    </ul>
  );
}

export function Tags({ items, max, label = "Technologies" }: { items: string[]; max?: number; label?: string }) {
  const list = nonEmpty(items).slice(0, max);
  if (list.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {list.map((item) => (
        <li
          key={item}
          className={`rounded-[2px] border ${INK_BORDER} bg-charcoal/[0.05] px-2 py-0.5 font-mono text-xs text-charcoal/90`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Prose({ text, dropCap = false }: { text: string; dropCap?: boolean }) {
  if (!hasText(text)) return null;
  return (
    <p className={`text-pretty font-serif text-lg leading-[1.7] text-charcoal ${dropCap ? "drop-cap" : ""}`}>
      {text}
    </p>
  );
}

export interface BookLink {
  label: string;
  href: string | undefined;
  icon?: LucideIcon;
}

export function LinkButtons({ links }: { links: BookLink[] }) {
  const list = links.filter((l): l is BookLink & { href: string } => hasText(l.href));
  if (list.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-10 items-center gap-2 rounded-[2px] border ${INK_BORDER} bg-charcoal/[0.04] px-3 font-mono text-[11px] uppercase tracking-[0.15em] text-charcoal transition-colors hover:bg-charcoal hover:text-parchment-light`}
          >
            {Icon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
            {label}
            <ExternalLink className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
