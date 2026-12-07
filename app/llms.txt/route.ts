import { absoluteUrl, getAllUrls, hasText, portfolio } from "@/lib/portfolio";

export const dynamic = "force-static";

export function GET() {
  const { site, author, seo } = portfolio;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    hasText(author.headline) ? author.headline : "",
    seo.alternateNames?.length ? `Also known as: ${seo.alternateNames.join(", ")}.` : "",
    "",
    "## Pages",
    "",
    ...getAllUrls().map((u) => `- [${u.title}](${absoluteUrl(u.path)}): ${u.description}`),
    "",
    "## Profiles",
    "",
    ...(seo.sameAs ?? []).map((url) => `- ${url}`),
    "",
  ];
  return new Response(lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
