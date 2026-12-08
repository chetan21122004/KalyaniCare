import Link from "next/link";
import Navbar from "@/app/components/site/Navbar";
import Footer from "@/app/components/site/Footer";
import CoverageDirectory from "@/app/components/site/CoverageDirectory";
import LocalEnquiry from "@/app/components/site/LocalEnquiry";
import { PUBLISHED_LOCATIONS, getPublishedLocation, locationHref } from "@/lib/seo/catalog";
import { seoMetadata } from "@/lib/seo/metadata";
import { getAbsoluteSiteUrl } from "@/lib/services";

export const metadata = seoMetadata("Nanny & Babysitter Coverage in Pune 411057", "Explore nanny and babysitter care for homes in PIN 411057: Hinjewadi phases, Wakad, Marunji, Maan and selected townships. Check your exact address.", "/areas/411057");

export default function CoveragePage() {
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Nanny care coverage in 411057", url: getAbsoluteSiteUrl("/areas/411057"), mainEntity: { "@type": "ItemList", itemListElement: PUBLISHED_LOCATIONS.map((location, index) => ({ "@type": "ListItem", position: index + 1, name: location.name, url: getAbsoluteSiteUrl(locationHref(location.slug)) })) } };
  return <><Navbar /><main className="mx-auto w-full max-w-6xl px-4 pt-28 pb-8">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <nav aria-label="Breadcrumb" className="mb-7 text-sm"><Link href="/" className="underline">Home</Link> / <span aria-current="page">411057 coverage</span></nav>
    <h1 className="text-3xl font-bold text-primary-deep md:text-4xl">Nanny care in Pune 411057</h1>
    <p className="mt-4 max-w-3xl leading-7">KalyaniCare Nanny Services accepts babysitter and nanny enquiries for homes in PIN 411057. Find your locality below, or share an unlisted society in this PIN. Your exact home address, care hours and caregiver availability are confirmed before a booking.</p>
    <section aria-label="Coverage directory" className="py-8"><CoverageDirectory entries={PUBLISHED_LOCATIONS.map((location) => ({ name: location.name, href: locationHref(location.slug), summary: location.summary, parentName: location.parentSlug ? getPublishedLocation(location.parentSlug)?.name || "" : "" }))} /></section>
    <div className="grid items-start gap-8 border-t py-9 md:grid-cols-2">
      <section><h2 className="text-2xl font-bold text-primary-deep">Check the PIN on your home address</h2><p className="mt-4 leading-7">Locality names and road names can overlap. A landmark in 411057 does not establish that every nearby building has the same PIN. Use your society&apos;s postal address when enquiring. Homes outside 411057 are outside our current service area.</p><p className="mt-4 leading-7">These listings identify places to enquire from, not live caregiver availability or partnerships with societies. There is no need to send separate enquiries when your address mentions both a township and its parent locality.</p><Link href="/nanny-care" className="mt-5 inline-block text-primary underline">Compare care arrangements</Link></section>
      <LocalEnquiry />
    </div>
  </main><Footer /></>;
}
