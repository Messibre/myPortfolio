import data from "@/data/portfolio.json";

export type StatKind = "live" | "testnet" | "simulated" | "award" | "fact";

export interface Stat {
  value: string;
  label: string;
  kind: StatKind;
}

export interface Plate {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectLinks {
  live: string;
  source: string;
  demo: string;
  blog: string;
  repos?: { label: string; href: string }[];
}

export type ProjectShelf = "works" | "web3";
export type ShelfId = ProjectShelf | "community";

export interface Project {
  slug: string;
  shelf: ProjectShelf;
  tier: number;
  chain?: string;
  title: string;
  pitch: string;
  summary: string;
  badges?: string[];
  status: string;
  year: number | string;
  role: string;
  team: string;
  stack: string[];
  problem: string;
  highlights: string[];
  hardest: string;
  stats: Stat[];
  links: ProjectLinks;
  plates: Plate[];
}

export interface CommunityEntry {
  slug: string;
  title: string;
  org: string;
  role: string;
  since: string;
  summary: string;
  mission?: string;
  highlights: string[];
  stats: Stat[];
  links: { site: string; telegram: string; linkedin?: string; x?: string; email?: string };
  plates: Plate[];
}

export interface Experience {
  org: string;
  role: string;
  period: string;
  place: string;
  type: string;
  summary: string[];
  link?: string;
}

export interface Achievement {
  event: string;
  project: string;
  result: string;
  year: number | string;
}

export interface Contact {
  email: string;
  github: string;
  linkedin: string;
  x: string;
  telegramChannel: string;
  whatsapp: string;
  upwork: string;
  blog: { label: string; url: string };
  youtube: string;
}

export interface Portfolio {
  site: {
    name: string;
    url: string;
    title: string;
    description: string;
    tagline: string;
    location: string;
    cv: string;
  };
  author: {
    headline: string;
    bio: string[];
    summary?: string[];
    topSkills?: string[];
    recognition?: string;
    beyondCode: string[];
    writings?: { title: string; href: string; note?: string }[];
    empoweringWomen?: string[];
    credit: string;
  };
  education: { school: string; degree: string; years: string; current: string };
  experience: Experience[];
  skills: Record<string, string[]>;
  achievements: { headline: string; items: Achievement[] };
  projects: Project[];
  community: CommunityEntry[];
  method: { title: string; intro?: string; steps: { name: string; text: string }[] };
  contact: Contact;
  seo: {
    alternateNames: string[];
    keywords: string[];
    sameAs: string[];
    ogImage: string;
  };
}

export const portfolio = data as unknown as Portfolio;

export const SHELF_LABELS: Record<ShelfId, string> = {
  works: "Selected Works",
  web3: "Web3",
  community: "Community",
};

/* ── Value guards ─────────────────────────────────────────── */

export function hasText(value: unknown): value is string | number {
  if (typeof value === "number") return Number.isFinite(value);
  return typeof value === "string" && value.trim().length > 0;
}

export function nonEmpty(list: readonly string[] | undefined | null): string[] {
  return (list ?? []).filter(hasText);
}

export function visibleStats(stats: Stat[] | undefined): Stat[] {
  return (stats ?? []).filter((s) => hasText(s.value) && hasText(s.label)).slice(0, 3);
}

/** A plate needs both a file and a description to be shown. */
export function visiblePlates(plates: Plate[] | undefined): Plate[] {
  return (plates ?? []).filter((p) => hasText(p.src) && hasText(p.alt));
}

export function hasTopAward(stats: Stat[] | undefined): boolean {
  return (stats ?? []).some((s) => s.kind === "award" && hasText(s.value));
}

export function firstSentence(text: string): string {
  if (!hasText(text)) return "";
  const match = text.match(/^.*?[.!?](\s|$)/);
  return (match ? match[0] : text).trim();
}

/* ── Roman numerals ───────────────────────────────────────── */

const ROMAN_TABLE: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function toRoman(n: number): string {
  let rest = Math.floor(n);
  if (rest <= 0 || rest >= 4000) return String(n);
  let out = "";
  for (const [value, numeral] of ROMAN_TABLE) {
    while (rest >= value) {
      out += numeral;
      rest -= value;
    }
  }
  return out;
}

/* ── Shelves and lookups ──────────────────────────────────── */

export function getShelf(shelf: "works" | "web3"): Project[];
export function getShelf(shelf: "community"): CommunityEntry[];
export function getShelf(shelf: ShelfId): Project[] | CommunityEntry[] {
  if (shelf === "community") return portfolio.community ?? [];
  return (portfolio.projects ?? []).filter((p) => p.shelf === shelf);
}

export function getProjectBySlug(slug: string, shelf?: ProjectShelf): Project | undefined {
  return (portfolio.projects ?? []).find(
    (p) => p.slug === slug && (shelf ? p.shelf === shelf : true),
  );
}

export function getCommunityBySlug(slug: string): CommunityEntry | undefined {
  return (portfolio.community ?? []).find((c) => c.slug === slug);
}

export function bookHref(shelf: ShelfId, slug: string): string {
  return `/${shelf}/${slug}`;
}

export interface Neighbour {
  href: string;
  title: string;
}

export interface LibraryPosition {
  volumeLabel: string;
  prev?: Neighbour;
  next?: Neighbour;
}

export const AUTHOR_BOOK: Neighbour = { href: "/author", title: "About Me" };
export const METHOD_BOOK: Neighbour = { href: "/method", title: "How I Work" };

/** Reading order of the whole library: left to right, shelf by shelf, as on the homepage. */
export function getLibraryOrder(): Neighbour[] {
  const toBooks = (shelf: ShelfId, items: { slug: string; title: string }[]) =>
    items.map((item) => ({ href: bookHref(shelf, item.slug), title: item.title }));
  return [
    AUTHOR_BOOK,
    ...toBooks("works", getShelf("works")),
    ...toBooks("web3", getShelf("web3")),
    METHOD_BOOK,
    ...toBooks("community", getShelf("community")),
  ];
}

/** Previous and next wrap around, so no volume is a dead end. */
export function getLibraryPosition(href: string): LibraryPosition {
  const order = getLibraryOrder();
  const total = order.length;
  const index = Math.max(0, order.findIndex((book) => book.href === href));
  return {
    volumeLabel: `Vol. ${toRoman(index + 1)} / ${toRoman(total)}`,
    prev: total > 1 ? order[(index - 1 + total) % total] : undefined,
    next: total > 1 ? order[(index + 1) % total] : undefined,
  };
}

/* ── Derived facts ────────────────────────────────────────── */

export function getCurrentEmployer(): Experience | undefined {
  return (portfolio.experience ?? []).find((e) => /present/i.test(e.period));
}

/** Short text for meta descriptions: the book summary, falling back to the pitch. */
export function projectDescription(project: Project): string {
  return hasText(project.summary) ? project.summary : project.pitch;
}

/** Long text for structured data: the full problem statement and highlights. */
export function projectLongDescription(project: Project): string {
  return [project.problem, ...nonEmpty(project.highlights)].filter(hasText).join(" ");
}

export interface SiteUrl {
  path: string;
  title: string;
  description: string;
}

export function getAllUrls(): SiteUrl[] {
  const { site, author, method } = portfolio;
  const urls: SiteUrl[] = [
    { path: "/", title: site.title, description: site.description },
    {
      path: "/author",
      title: "About Me",
      description: `About ${site.name}: ${author.headline}.`,
    },
    {
      path: "/method",
      title: method.title,
      description: `How ${site.name} plans, builds, tests and ships software.`,
    },
    { path: "/cv", title: "CV", description: `Curriculum vitae of ${site.name}.` },
  ];
  for (const project of portfolio.projects ?? []) {
    urls.push({
      path: bookHref(project.shelf, project.slug),
      title: project.title,
      description: project.pitch,
    });
  }
  for (const entry of portfolio.community ?? []) {
    urls.push({
      path: bookHref("community", entry.slug),
      title: entry.title,
      description: entry.summary,
    });
  }
  return urls;
}

export function absoluteUrl(path: string): string {
  return new URL(path, portfolio.site.url).toString();
}
