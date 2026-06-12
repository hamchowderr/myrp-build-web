import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";
import { source } from "@/lib/source";
import { posts } from "@/app/(site)/blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/pricing", priority: 0.9 },
    { path: "/download", priority: 0.9 },
    { path: "/docs", priority: 0.7 },
    { path: "/blog", priority: 0.6 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${base}${r.path}`,
    changeFrequency: "weekly",
    priority: r.priority,
  }));

  const docsEntries: MetadataRoute.Sitemap = source
    .getPages()
    .filter((p) => p.url !== "/docs")
    .map((p) => ({
      url: `${base}${p.url}`,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...docsEntries, ...blogEntries];
}
