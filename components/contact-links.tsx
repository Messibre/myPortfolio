import { Briefcase, Github, Linkedin, Mail, MessageCircle, Send, Youtube } from "lucide-react";
import { hasText, portfolio } from "@/lib/portfolio";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

type IconComponent = (props: { className?: string }) => React.ReactNode;

interface ContactItem {
  key: string;
  label: string;
  href: string;
  Icon: IconComponent;
  external: boolean;
}

export function getContactItems(): ContactItem[] {
  const c = portfolio.contact;
  const items: (ContactItem | null)[] = [
    hasText(c.email)
      ? { key: "email", label: "Email", href: `mailto:${c.email}`, Icon: Mail, external: false }
      : null,
    hasText(c.github) ? { key: "github", label: "GitHub", href: c.github, Icon: Github, external: true } : null,
    hasText(c.linkedin)
      ? { key: "linkedin", label: "LinkedIn", href: c.linkedin, Icon: Linkedin, external: true }
      : null,
    hasText(c.x) ? { key: "x", label: "X", href: c.x, Icon: XIcon, external: true } : null,
    hasText(c.telegramChannel)
      ? { key: "telegram", label: "Telegram", href: c.telegramChannel, Icon: Send, external: true }
      : null,
    hasText(c.whatsapp)
      ? { key: "whatsapp", label: "WhatsApp", href: c.whatsapp, Icon: MessageCircle, external: true }
      : null,
    hasText(c.upwork) ? { key: "upwork", label: "Upwork", href: c.upwork, Icon: Briefcase, external: true } : null,
    hasText(c.youtube) ? { key: "youtube", label: "YouTube", href: c.youtube, Icon: Youtube, external: true } : null,
  ];
  return items.filter((item): item is ContactItem => item !== null);
}

export function ContactLinks({ tone = "night" }: { tone?: "night" | "paper" }) {
  const items = getContactItems();
  if (items.length === 0) return null;

  const linkClass =
    tone === "night"
      ? "text-muted-foreground hover:text-parchment"
      : "text-ink-muted hover:text-charcoal";

  return (
    <ul className="flex flex-wrap items-center gap-1" aria-label="Contact links">
      {items.map(({ key, label, href, Icon, external }) => (
        <li key={key}>
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`flex h-11 w-11 items-center justify-center rounded transition-colors ${linkClass}`}
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className="sr-only">
              {label}
              {external ? " (opens in a new tab)" : ""}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
