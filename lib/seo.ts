import type { Metadata } from "next";
import {
  absoluteUrl,
  getCurrentEmployer,
  hasText,
  portfolio,
  projectDescription,
  projectLongDescription,
  type Project,
} from "@/lib/portfolio";

const { site, seo } = portfolio;

export const PERSON_ID = `${site.url}/#person`;

export function bookTitle(title: string): string {
  return `${title} | ${site.name} (MessiBre)`;
}

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      title,
      description,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function personJsonLd() {
  const employer = getCurrentEmployer();
  const knowsAbout = Object.values(portfolio.skills ?? {}).flat().filter(hasText);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: seo.alternateNames.filter(hasText),
    jobTitle: site.tagline,
    description: portfolio.author.headline,
    url: site.url,
    email: hasText(portfolio.contact.email) ? `mailto:${portfolio.contact.email}` : undefined,
    sameAs: seo.sameAs.filter(hasText),
    alumniOf: hasText(portfolio.education.school)
      ? { "@type": "CollegeOrUniversity", name: portfolio.education.school }
      : undefined,
    worksFor: employer ? { "@type": "Organization", name: employer.org } : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    },
    knowsAbout,
  };
}

export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: site.url,
    name: site.title,
    description: site.description,
    mainEntity: { "@id": PERSON_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function softwareJsonLd(project: Project, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: projectLongDescription(project) || projectDescription(project),
    abstract: projectDescription(project),
    url: hasText(project.links.live) ? project.links.live : absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    author: { "@id": PERSON_ID },
    applicationCategory: project.shelf === "web3" ? "FinanceApplication" : "WebApplication",
    operatingSystem: "Web",
    keywords: project.stack.filter(hasText).join(", "),
    ...(hasText(project.links.source) ? { codeRepository: project.links.source } : {}),
  };
}
