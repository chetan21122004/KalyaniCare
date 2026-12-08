import { notFound } from "next/navigation";
import SeoContentPage from "@/app/components/site/SeoContentPage";
import { PUBLISHED_LOCATIONS, getPublishedLocation, locationHref } from "@/lib/seo/catalog";
import { CARE_GUIDES, careHref } from "@/lib/seo/care";
import { localServiceSchema, seoMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ programmaticSlug: string }> };
const prefix = "nanny-service-in-";
export const dynamicParams = false;

function resolve(slug: string) {
  return slug.startsWith(prefix) ? getPublishedLocation(slug.slice(prefix.length)) : undefined;
}
export function generateStaticParams() {
  return PUBLISHED_LOCATIONS.map((location) => ({ programmaticSlug: prefix + location.slug }));
}
export async function generateMetadata({ params }: Props) {
  const location = resolve((await params).programmaticSlug);
  if (!location) notFound();
  const path = locationHref(location.slug);
  const title =
    "seoTitle" in location && typeof location.seoTitle === "string"
      ? location.seoTitle
      : `Nanny & Babysitter in ${location.name}, 411057`;
  const description =
    "seoDescription" in location && typeof location.seoDescription === "string"
      ? location.seoDescription
      : location.summary;
  return seoMetadata(title, description, path);
}
export default async function ProgrammaticPage({ params }: Props) {
  const location = resolve((await params).programmaticSlug);
  if (!location) notFound();
  const path = locationHref(location.slug);
  const parent = location.parentSlug ? getPublishedLocation(location.parentSlug) : undefined;
  const title =
    "pageHeading" in location && typeof location.pageHeading === "string"
      ? location.pageHeading
      : `Nanny & babysitter in ${location.name}`;
  const extraFaqs =
    "extraFaqs" in location && Array.isArray(location.extraFaqs)
      ? (location.extraFaqs as { question: string; answer: string }[])
      : [];
  const hasCostsSection = location.sections.some((section) =>
    /pricing|care options and costs/i.test(section.heading),
  );
  const breadcrumbs = [
    { name: "Home", path: "/" }, { name: "411057 coverage", path: "/areas/411057" },
    ...(parent ? [{ name: parent.name, path: locationHref(parent.slug) }] : []),
    { name: location.name, path },
  ];
  const schema = localServiceSchema(title, location.summary, path, location.name, breadcrumbs);
  const related = PUBLISHED_LOCATIONS.filter((record) => location.relatedSlugs.includes(record.slug) || record.parentSlug === location.slug);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <SeoContentPage title={title} intro={location.summary} location={location.name}
      breadcrumb={breadcrumbs.slice(0, -1).map((item) => ({ label: item.name, href: item.path }))}
      source={location.source}
      sections={[
        { heading: `Your ${location.name} address`, body: location.addressContext },
        ...location.sections,
        ...(hasCostsSection
          ? []
          : [
              {
                heading: "Care options and costs",
                body: "Discuss recurring infant and toddler care at home. Share your child's age, number of children, daily hours (minimum six hours per day for regular arrangements), and agreed duties to request a current quote. Confirm nanny salary, observation-period terms, placement and support fees, overtime, notice, and replacement conditions before starting. Availability is confirmed individually; a locality page is not a live caregiver listing.",
              },
            ]),
      ]}
      checklist={location.checklist}
      faq={[
        ...extraFaqs,
        location.faq,
        {
          question: "Can I enquire if my society is not listed?",
          answer:
            "Yes, if your home uses PIN 411057. Share the society or building and the postal address so the team can confirm the location and discuss your schedule. Nearby addresses with a different PIN are outside this service area.",
        },
      ]}
      links={[
        { label: "All 411057 coverage", href: "/areas/411057" },
        { label: "Babysitter & nanny service", href: "/services/babysitting" },
        ...related.map((record) => ({ label: record.name, href: locationHref(record.slug) })),
        ...CARE_GUIDES.map((guide) => ({ label: guide.title, href: careHref(guide.slug) })),
      ]}
    />
  </>;
}
