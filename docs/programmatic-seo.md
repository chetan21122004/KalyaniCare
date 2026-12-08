# KalyaniCare programmatic SEO

## Publication model

The service boundary is residential addresses in PIN 411057. The initial catalog contains nine location pages (six locality pages and three township pages), six distinct care guides, and two directories. This is not an exhaustive postal boundary map or a live caregiver inventory.

`lib/seo/locations.json` owns public local coverage. `lib/areas.ts` is only a compatibility view. Routes, sitemap, homepage links, footer links and enquiry choices use approved records. Existing public locality URLs are retained where applicable. Baner and Bhumkar Chowk are not generated. A neighbouring landmark cannot verify a home's PIN.

Address references were checked on 2026-09-06. They verify specific published addresses, not every building in a locality, service availability or a relationship with the referenced organisation. Confirm the family's exact address during enquiry handling.

## Adding places at scale

1. Add a record with `status: "draft"`. Drafts have no route, sitemap entry or public internal links.
2. Confirm the postal address against an attributable primary source. Store the source URL, label, address and actual check date. Never assign 411057 based only on proximity or a keyword.
3. Write a distinct summary, address context, at least two useful local planning sections, an enquiry checklist and a local FAQ. Do not clone a page and swap a society name. Use the parent page if there is insufficient distinct information.
4. Set a real parent where appropriate. Related slugs must resolve to published records. Do not publish separate pages for nanny, babysitter, ayah, different spellings or each shift in the same place.
5. Review every factual assertion. Do not invent availability, staffing counts, reviews, police verification, placements, pricing, response times, partnerships or access rules. Only add specific business evidence with permission and substantiation.
6. Set `status: "published"` and `updatedAt` to the actual editorial change date. Run `npm run test:seo`, `npm run seo:check`, `npm run lint` and `npm run build` before deployment.

`prebuild` runs the catalog audit. It rejects duplicate slugs, outside-PIN records, missing evidence, incomplete content, invalid dates, broken relationships, parent cycles and highly similar content. Runtime publication filtering also excludes drafts and individually invalid records. Similarity is an editorial warning threshold, not a Google ranking metric. Passing automated checks does not replace reading the page or establish a factual claim as true.

Care arrangements live in `lib/seo/care-guides.json`. Add a guide only for a distinct parent decision. Avoid multiplying all care guides by all areas. Existing blog articles remain the destination for pricing and interview-comparison topics.

## Canonical URLs and crawl checks

The verified production fallback is `https://www.kalyanicare.com`. Explicit `NEXT_PUBLIC_SITE_URL` or `SITE_URL` overrides remain supported; use the real public origin in production. Vercel preview URLs are not used as a fallback canonical. Restrict preview deployments through hosting settings when necessary.

The sitemap contains canonical, published pages and actual content-change dates. Unknown, draft, old non-nanny and outside-scope routes return 404 rather than falling back to generic content. Robots permits crawling. No crawl-rate or indexing guarantee is implied.

After deployment, inspect `/`, `/areas/411057`, a local page, a care page, `/sitemap.xml` and `/robots.txt` on the public host. Confirm HTTP 200, self-canonical URLs, no unexpected noindex and reachable assets. Review representative excluded URLs in Search Console. A redirect exclusion is expected for an intentional redirect; inspect its destination rather than trying to index the redirecting URL.

`npm run test:seo:browser` audits all sitemap pages, retired URLs, desktop/mobile layouts, directory search, PIN checks and contact flows. Start a local server first; `SEO_TEST_URL` defaults to `http://localhost:3100`. The script requires Playwright, either locally installed or via a package directory in `PLAYWRIGHT_MODULE`. Set `SEO_BROWSER_CHANNEL=chrome` to use an installed Chrome. External resources and enquiry submissions are intercepted, so this test sends no real leads. Screenshots are written to ignored `.local/seo/`.

## Lead measurement

Local page forms validate PIN 411057 and prepare a WhatsApp message containing society, child's age group, hours, preferred start date and page path. The user still sends the WhatsApp message. They do not silently submit to another endpoint.

- `contact_click`: phone intent from the local form.
- `enquiry_handoff`: a valid local enquiry opened in WhatsApp, not a confirmed lead.
- `generate_lead`: existing Formspree forms received a successful response.

Analytics events contain only method, content group, page path and service PIN. They exclude names, phone numbers, society details and child data. Existing Formspree endpoints and GA configuration are retained. PIN checks improve the website flow; they are not server-side protection for the third-party endpoint.

Use a business lead log to record source page, in-PIN qualification, trial and placement outcome. Actual calls, sent WhatsApp messages and bookings cannot be inferred from a click event. Configure the appropriate GA key event in the account and avoid counting a handoff as a placement.

## Expansion decisions

Review indexing, non-brand queries, qualified enquiries and placements by page group. Expand the catalog when there is both distinct local evidence and a useful parent decision to support. Investigate weak existing pages before adding more URLs. Current caregiver availability, reviewed fees and consented local experience must come from the business, not generated copy.
