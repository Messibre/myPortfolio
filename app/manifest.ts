import type { MetadataRoute } from "next";
import { portfolio } from "@/lib/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: portfolio.site.title,
    short_name: "MessiBre",
    description: portfolio.site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0d14",
    theme_color: "#0a0d14",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
