import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CommunityBook } from "@/components/book/community-book";
import { JsonLd } from "@/components/json-ld";
import { bookHref, firstSentence, getCommunityBySlug, getShelf, hasText } from "@/lib/portfolio";
import { bookTitle, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getShelf("community").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCommunityBySlug(slug);
  if (!entry) return {};
  const lead = [entry.role, entry.org].filter(hasText).join(", ");
  return buildMetadata({
    title: bookTitle(entry.title),
    description: [lead ? `${lead}.` : "", firstSentence(entry.summary)].filter(hasText).join(" "),
    path: bookHref("community", entry.slug),
  });
}

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getCommunityBySlug(slug);
  if (!entry) notFound();
  const path = bookHref("community", entry.slug);
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Library", path: "/" },
          { name: "Community", path: "/" },
          { name: entry.title, path },
        ])}
      />
      <CommunityBook entry={entry} />
    </>
  );
}
