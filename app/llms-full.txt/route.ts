import {
  SHELF_LABELS,
  absoluteUrl,
  bookHref,
  hasText,
  nonEmpty,
  portfolio,
  type Stat,
} from "@/lib/portfolio";

export const dynamic = "force-static";

const bullets = (items: readonly string[] | undefined) => nonEmpty(items).map((item) => `- ${item}`);
const stats = (list: Stat[] | undefined) =>
  (list ?? []).filter((s) => hasText(s.value)).map((s) => `- ${s.value}: ${s.label}`);
const link = (label: string, href: string | undefined) => (hasText(href) ? `- ${label}: ${href}` : "");

export function GET() {
  const { site, author, education, experience, skills, achievements, projects, community, method, contact, seo } =
    portfolio;

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    author.headline,
    seo.alternateNames?.length ? `Also known as: ${seo.alternateNames.join(", ")}.` : "",
    hasText(site.location) ? `Based in ${site.location}.` : "",
    "",
    "## About",
    "",
    ...nonEmpty(author.summary ?? author.bio),
    "",
    ...nonEmpty(author.bio),
    "",
    hasText(author.recognition) ? `Recognition: ${author.recognition}.` : "",
    "",
    "## Education",
    "",
    [education.degree, education.school, education.years, education.current].filter(hasText).join(", "),
    "",
    "## Experience",
    "",
    ...(experience ?? []).flatMap((job) => [
      `### ${job.role}, ${job.org}`,
      [job.period, job.place, job.type].filter(hasText).join(" · "),
      ...bullets(job.summary),
      "",
    ]),
    "## Skills",
    "",
    ...Object.entries(skills ?? {}).map(([group, list]) => `- ${group}: ${nonEmpty(list).join(", ")}`),
    "",
    "## Awards",
    "",
    hasText(achievements?.headline) ? achievements.headline : "",
    ...(achievements?.items ?? []).map((a) =>
      `- ${[a.result, a.event, a.project, a.year].filter(hasText).join(", ")}`,
    ),
    "",
  ];

  for (const shelf of ["works", "web3"] as const) {
    lines.push(`## ${SHELF_LABELS[shelf]}`, "");
    for (const p of (projects ?? []).filter((project) => project.shelf === shelf)) {
      lines.push(
        `### ${p.title}`,
        absoluteUrl(bookHref(p.shelf, p.slug)),
        "",
        p.pitch,
        "",
        hasText(p.summary) ? p.summary : "",
        "",
        [
          hasText(p.role) ? `Role: ${p.role}` : "",
          hasText(p.team) ? `Team: ${p.team}` : "",
          hasText(p.year) ? `Year: ${p.year}` : "",
          hasText(p.status) ? `Status: ${p.status}` : "",
          hasText(p.chain) ? `Chain: ${p.chain}` : "",
        ]
          .filter(hasText)
          .join(" · "),
        nonEmpty(p.stack).length ? `Stack: ${nonEmpty(p.stack).join(", ")}` : "",
        ...bullets(p.badges).map((b) => b.replace(/^- /, "- Award: ")),
        "",
        hasText(p.problem) ? `Problem: ${p.problem}` : "",
        "",
        ...(nonEmpty(p.highlights).length ? ["Highlights:", ...bullets(p.highlights)] : []),
        "",
        hasText(p.hardest) ? `Hardest part: ${p.hardest}` : "",
        "",
        ...(stats(p.stats).length ? ["Numbers:", ...stats(p.stats)] : []),
        "",
        link("Live", p.links?.live),
        link("Code", p.links?.source),
        link("Demo", p.links?.demo),
        ...(p.links?.repos ?? []).map((r) => link(r.label, r.href)),
        "",
      );
    }
  }

  lines.push(`## ${method.title}`, "", hasText(method.intro) ? method.intro : "", "");
  method.steps.forEach((step, i) => lines.push(`${i + 1}. ${step.name}: ${step.text}`));
  lines.push("", `## ${SHELF_LABELS.community}`, "");

  for (const c of community ?? []) {
    lines.push(
      `### ${c.title}`,
      absoluteUrl(bookHref("community", c.slug)),
      "",
      [c.role, c.org, hasText(c.since) ? `since ${c.since}` : ""].filter(hasText).join(", "),
      "",
      c.summary,
      "",
      hasText(c.mission) ? `Mission: ${c.mission}` : "",
      ...(nonEmpty(c.highlights).length ? ["Highlights:", ...bullets(c.highlights)] : []),
      ...(stats(c.stats).length ? ["Numbers:", ...stats(c.stats)] : []),
      link("Site", c.links?.site),
      link("Telegram", c.links?.telegram),
      link("LinkedIn", c.links?.linkedin),
      link("X", c.links?.x),
      "",
    );
  }

  lines.push(
    "## Contact",
    "",
    link("Email", contact.email),
    link("GitHub", contact.github),
    link("LinkedIn", contact.linkedin),
    link("X", contact.x),
    link("Telegram", contact.telegramChannel),
    link("WhatsApp", contact.whatsapp),
    link("Upwork", contact.upwork),
    link("YouTube", contact.youtube),
    link("Blog", contact.blog?.url),
    link("CV", absoluteUrl("/cv")),
    "",
  );

  const text = lines
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n")
    .replace(/\+?\d[\d\s-]{8,}\d/g, "");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
