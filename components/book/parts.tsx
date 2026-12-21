import { BookOpen, ExternalLink, type LucideIcon } from "lucide-react";
import { hasText, nonEmpty } from "@/lib/portfolio";

export function RunningLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">{children}</p>;
}

export function BookTitle({ id, title }: { id: string; title: string }) {
  return (
    <div className="mb-4">
      <h1
        id={id}
        tabIndex={-1}
        className="text-balance font-serif text-2xl font-bold leading-tight text-charcoal outline-none md:text-3xl"
      >
        {title}
      </h1>
      <span className="mt-3 block h-px w-[60px] bg-charcoal/40" aria-hidden="true" />
    </div>
  );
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
    <ul className="mb-6 flex flex-wrap gap-2" aria-label="Awards">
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

export function FieldList({ fields }: { fields: { label: string; value?: string | number }[] }) {
  const list = fields.filter((f) => hasText(String(f.value ?? "")));
  if (list.length === 0) return null;
  return (
    <dl className="mb-6 grid grid-cols-2 gap-x-6 gap-y-4">
      {list.map((field) => (
        <div key={field.label} className={`flex flex-col gap-1 ${field.label === "Role" ? "col-span-2" : ""}`}>
          <dt className="font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">{field.label}</dt>
          <dd className="font-mono text-sm text-charcoal">{field.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Tags({ items, max, label = "Stack" }: { items: string[]; max?: number; label?: string }) {
  const list = nonEmpty(items).slice(0, max);
  if (list.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {list.map((item) => (
        <li
          key={item}
          className="rounded-sm border border-charcoal/20 bg-charcoal/[0.06] px-2 py-0.5 font-mono text-xs text-charcoal/90"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Prose({ text, dropCap = false, large = false }: { text: string; dropCap?: boolean; large?: boolean }) {
  if (!hasText(text)) return null;
  return (
    <p
      className={`text-pretty font-serif leading-relaxed text-charcoal ${large ? "text-lg md:text-xl" : "text-base"} ${
        dropCap ? "drop-cap" : ""
      }`}
    >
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
    <ul className="flex flex-wrap gap-2 pt-3">
      {list.map(({ label, href, icon: Icon = ExternalLink }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-9 items-center gap-2 rounded-sm border border-charcoal/25 bg-charcoal/[0.04] px-3 font-mono text-xs uppercase tracking-[0.12em] text-charcoal transition-colors hover:bg-charcoal hover:text-parchment-light"
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
