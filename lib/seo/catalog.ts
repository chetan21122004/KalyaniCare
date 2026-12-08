import records from "./locations.json";
import { isPublishableLocation } from "./quality.mjs";
export { TARGET_POSTAL_CODE, locationQualityIssues } from "./quality.mjs";

export type LocationRecord = (typeof records)[number];
export function locationHref(slug: string) { return `/nanny-service-in-${slug}`; }
export const LOCATION_RECORDS: readonly LocationRecord[] = records;
export const PUBLISHED_LOCATIONS = LOCATION_RECORDS.filter(isPublishableLocation);
export function getPublishedLocation(slug: string) {
  return PUBLISHED_LOCATIONS.find((record) => record.slug === slug);
}
