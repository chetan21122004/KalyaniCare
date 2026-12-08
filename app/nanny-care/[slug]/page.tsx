import { notFound } from "next/navigation";
import SeoContentPage from "@/app/components/site/SeoContentPage";
import { CARE_GUIDES, careHref, getCareGuide } from "@/lib/seo/care";
import { seoMetadata } from "@/lib/seo/metadata";
import { BRAND_NAME, getAbsoluteSiteUrl } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return CARE_GUIDES.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const guide = getCareGuide((await params).slug);
  if (!guide) notFound();
  return seoMetadata(`${guide.title} in Pune 411057`, guide.description, careHref(guide.slug));
}
export default async function CarePage({ params }: Props) {
  const guide = getCareGuide((await params).slug);
  if (!guide) notFound();
  const path = careHref(guide.slug);
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: guide.title, description: guide.description, dateModified: guide.updatedAt, url: getAbsoluteSiteUrl(path), image: getAbsoluteSiteUrl("/assets/baby_imgs/3.jpg"), author: { "@type": "Organization", name: BRAND_NAME, url: getAbsoluteSiteUrl("/") }, mainEntityOfPage: getAbsoluteSiteUrl(path) },
    { "@type": "BreadcrumbList", itemListElement: [{ name: "Home", path: "/" }, { name: "Nanny care", path: "/nanny-care" }, { name: guide.title, path }].map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: getAbsoluteSiteUrl(item.path) })) },
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <SeoContentPage title={guide.title} intro={guide.intro} care={guide.title} breadcrumb={[{ label: "Home", href: "/" }, { label: "Nanny care", href: "/nanny-care" }]} sections={guide.sections} checklist={guide.checklist} faq={[guide.faq]} links={[
      { label: "Babysitter & nanny service", href: "/services/babysitting" }, { label: "Find your area in 411057", href: "/areas/411057" },
      ...guide.relatedSlugs.map((slug) => ({ label: getCareGuide(slug)!.title, href: careHref(slug) })),
    ]} />
  </>;
}
