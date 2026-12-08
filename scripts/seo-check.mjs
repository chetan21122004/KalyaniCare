import locations from "../lib/seo/locations.json" with { type: "json" };
import guides from "../lib/seo/care-guides.json" with { type: "json" };
import { catalogQualityIssues, isPublishableLocation } from "../lib/seo/quality.mjs";

const issues = catalogQualityIssues(locations, guides);
if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`SEO catalog passed: ${locations.filter(isPublishableLocation).length} location pages, ${guides.length} care guides; PIN 411057 only.`);
}
