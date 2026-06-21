import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://tauseef-portfolio.vercel.app";
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/#billing`, lastModified: new Date() },
    { url: `${base}/#projects`, lastModified: new Date() },
    { url: `${base}/#contact`, lastModified: new Date() },
    ...projects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: new Date(),
    })),
  ];
}
