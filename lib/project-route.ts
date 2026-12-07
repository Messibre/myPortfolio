import { SHELF_LABELS, bookHref, projectDescription, type Project } from "@/lib/portfolio";
import { bookTitle, breadcrumbJsonLd, buildMetadata, softwareJsonLd } from "@/lib/seo";

export function projectMetadata(project: Project) {
  return buildMetadata({
    title: bookTitle(project.title),
    description: projectDescription(project),
    path: bookHref(project.shelf, project.slug),
  });
}

export function projectJsonLd(project: Project) {
  const path = bookHref(project.shelf, project.slug);
  return [
    softwareJsonLd(project, path),
    breadcrumbJsonLd([
      { name: "Library", path: "/" },
      { name: SHELF_LABELS[project.shelf], path: "/" },
      { name: project.title, path },
    ]),
  ];
}
