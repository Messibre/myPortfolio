import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectBook } from "@/components/book/project-book";
import { JsonLd } from "@/components/json-ld";
import { getProjectBySlug, getShelf } from "@/lib/portfolio";
import { projectJsonLd, projectMetadata } from "@/lib/project-route";

const SHELF = "works" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return getShelf(SHELF).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug, SHELF);
  return project ? projectMetadata(project) : {};
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug, SHELF);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <ProjectBook project={project} />
    </>
  );
}
