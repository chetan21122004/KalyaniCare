/**
 * Shared Schema.org fragments used across all page JSON-LD blocks.
 * Single source of truth — edit here, all pages pick it up automatically.
 */

/** Mo-Su 8 AM – 9 PM IST */
export const SCHEMA_OPENING_HOURS = ["Mo-Su 08:00-21:00"] as const;

export const SCHEMA_PRICE_RANGE = "₹₹" as const;

/** Primary hero image for the business */
export const SCHEMA_BUSINESS_IMAGE = "https://www.kalyanicare.com/assets/baby_imgs/1.jpg" as const;

/** All service areas — drives areaServed array on LocalBusiness */
export const SCHEMA_AREA_SERVED = ["Residential addresses in Pune PIN 411057"] as const;

/**
 * Returns the enriched LocalBusiness node.
 * Merge with page-specific overrides using spread syntax.
 */
export function getLocalBusinessSchemaBase(homeUrl: string) {
  return {
    "@type": "LocalBusiness" as const,
    image: SCHEMA_BUSINESS_IMAGE,
    openingHours: SCHEMA_OPENING_HOURS,
    priceRange: SCHEMA_PRICE_RANGE,
    areaServed: SCHEMA_AREA_SERVED.map((name) => ({
      "@type": "Place" as const,
      name,
    })),
  };
}
