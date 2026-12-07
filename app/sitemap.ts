import type { MetadataRoute } from "next";
import { absoluteUrl, getAllUrls } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return getAllUrls().map(({ path }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/author" ? 0.9 : 0.7,
  }));
}
