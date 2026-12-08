import { test } from "node:test";
import assert from "node:assert/strict";
import locations from "../lib/seo/locations.json" with { type: "json" };
import guides from "../lib/seo/care-guides.json" with { type: "json" };
import { isPublishableLocation, catalogQualityIssues, locationQualityIssues } from "../lib/seo/quality.mjs";

test("reviewed catalog has valid, distinct pages and resolvable links", () => {
  assert.deepEqual(catalogQualityIssues(locations, guides), []);
});
test("drafts, outside-PIN addresses and missing evidence cannot publish", () => {
  const record = structuredClone(locations[0]);
  assert.equal(isPublishableLocation({ ...record, status: "draft" }), false);
  assert.equal(isPublishableLocation({ ...record, postalCode: "411045" }), false);
  assert.equal(isPublishableLocation({ ...record, source: null }), false);
  assert.equal(isPublishableLocation({ ...record, sections: [] }), false);
  assert.equal(isPublishableLocation({ ...record, updatedAt: "2099-01-01" }), false);
  assert.ok(locationQualityIssues({ ...record, updatedAt: "2026-02-30" }).includes("invalid review date"));
});
test("an India editorial day is valid even before UTC midnight", () => {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const record = { ...structuredClone(locations[0]), updatedAt: today };
  assert.equal(locationQualityIssues(record).includes("invalid review date"), false);
});
test("name-swapped copy and duplicate slugs fail the publication audit", () => {
  const copy = { ...structuredClone(locations[0]), slug: "copied-place", name: "Copied Place" };
  assert.ok(catalogQualityIssues([...locations, copy], guides).some((issue) => issue.startsWith("similar content:")));
  assert.ok(catalogQualityIssues([...locations, locations[0]], guides).includes("duplicate location slug"));
});
test("broken links and circular parent relationships fail", () => {
  const broken = structuredClone(locations);
  broken[0].relatedSlugs.push("not-a-published-place");
  assert.ok(catalogQualityIssues(broken, guides).some((issue) => issue.includes("broken relation")));
  const circular = structuredClone(locations);
  circular[0].parentSlug = circular[1].slug;
  circular[1].parentSlug = circular[0].slug;
  assert.ok(catalogQualityIssues(circular, guides).some((issue) => issue.includes("circular parent")));
});
