import { PUBLISHED_LOCATIONS } from "./seo/catalog";

// Compatibility view: existing service links use the same approved catalog.
export const AREAS = PUBLISHED_LOCATIONS.map((location) => ({
  id: location.slug, slug: location.slug, name: location.name,
  shortName: location.name, description: location.summary, pincode: location.postalCode,
}));

export function getAreaBySlug(slug: string) {
  return AREAS.find((area) => area.slug === slug);
}

