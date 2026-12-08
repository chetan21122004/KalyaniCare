import type { MetadataRoute } from "next";

import { PUBLISHED_LOCATIONS, locationHref } from "@/lib/seo/catalog";
import { CARE_GUIDES, careHref } from "@/lib/seo/care";
import { getBlogEntriesForSitemap } from "@/lib/blog";
import { getAbsoluteSiteUrl, services } from "@/lib/services";

const SITE_LAST_MODIFIED = new Date("2026-09-06T00:00:00+05:30");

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
  staticPages.push(...["/areas/411057", "/nanny-care"].map((path) => ({
    url: getAbsoluteSiteUrl(path), lastModified: SITE_LAST_MODIFIED,
  })));

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: getAbsoluteSiteUrl(`/services/${s.slug}`),
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const areaPages: MetadataRoute.Sitemap = PUBLISHED_LOCATIONS.map((area) => ({
    url: getAbsoluteSiteUrl(locationHref(area.slug)),
    lastModified: new Date(`${area.updatedAt}T00:00:00+05:30`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  const carePages: MetadataRoute.Sitemap = CARE_GUIDES.map((guide) => ({
    url: getAbsoluteSiteUrl(careHref(guide.slug)), lastModified: new Date(`${guide.updatedAt}T00:00:00+05:30`),
  }));

  const blogPages = getBlogEntriesForSitemap(SITE_LAST_MODIFIED);

  const combined = [...staticPages, ...servicePages, ...areaPages, ...carePages, ...blogPages];
  return dedupeValidSitemapEntries(combined);
}
