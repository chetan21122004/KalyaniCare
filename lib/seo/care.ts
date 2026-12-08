import guides from "./care-guides.json";

export const CARE_GUIDES = guides;
export function careHref(slug: string) { return `/nanny-care/${slug}`; }
export function getCareGuide(slug: string) { return CARE_GUIDES.find((guide) => guide.slug === slug); }
