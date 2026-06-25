import type { MetadataRoute } from "next";

import { AREAS } from "@/lib/areas";
import { getBlogEntriesForSitemap } from "@/lib/blog";
import { getAbsoluteSiteUrl, services } from "@/lib/services";

const SITE_LAST_MODIFIED = new Date("2026-06-26T00:00:00+05:30");

function dedupeValidSitemapEntries(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const out: MetadataRoute.Sitemap = [];
  for (const entry of entries) {
    let href = entry.url;
    try {
      const u = new URL(href);
      if (u.protocol !== "http:" && u.protocol !== "https:") continue;
      href = u.href;
    } catch {
      continue;
    }
    if (seen.has(href)) continue;
    seen.add(href);
    out.push({ ...entry, url: href });
  }
  return out;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: getAbsoluteSiteUrl("/"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: getAbsoluteSiteUrl(`/services/${s.slug}`),
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const areaPages: MetadataRoute.Sitemap = AREAS.map((area) => ({
    url: getAbsoluteSiteUrl(`/nanny-service-in-${area.slug}`),
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: area.searchVolumeTier === "high" ? 0.9 : 0.8,
  }));

  const blogPages = getBlogEntriesForSitemap(SITE_LAST_MODIFIED);

  const combined = [...staticPages, ...servicePages, ...areaPages, ...blogPages];
  return dedupeValidSitemapEntries(combined);
}
