import type { Metadata } from "next";
import { Baby, Clock3, MapPin, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";

import Footer from "@/app/components/site/Footer";
import LocalProgrammaticTemplate, {
  type LocalProgrammaticTemplateData,
} from "@/app/components/site/LocalProgrammaticTemplate";
import Navbar from "@/app/components/site/Navbar";
import StickyWhatsApp from "@/app/components/site/StickyWhatsApp";
import { AREAS, getAreaBySlug } from "@/lib/areas";
import {
  CONTACT_PHONE_E164,
  GOOGLE_MAPS_DIRECTIONS_URL,
  getBusinessGeoJsonLd,
  getBusinessPostalAddressJsonLd,
} from "@/lib/contact";
import {
  SCHEMA_AGGREGATE_RATING,
  SCHEMA_AREA_SERVED,
  SCHEMA_BUSINESS_IMAGE,
  SCHEMA_OPENING_HOURS,
  SCHEMA_PRICE_RANGE,
} from "@/lib/schema";
import {
  AREA_SERVED_CITY,
  AREA_SERVED_LOCALITY,
  BRAND_NAME,
  getAbsoluteSiteUrl,
  getServiceBySlug,
  getWhatsAppHrefWithService,
} from "@/lib/services";

type PageProps = { params: Promise<{ programmaticSlug: string }> };
type BreadcrumbItem = { name: string; item: string };

export const dynamicParams = false;

const nannyPrefix = "nanny-service-in-";
const blobAsset = "/assets/baby_imgs/3.jpg";
const doodleAsset = "/assets/doodles/Baby-amico.svg";

const trustHighlights = [
  {
    icon: ShieldCheck,
    title: "Background-verified",
    description: "Profiles are screened before being recommended for child care at home.",
  },
  {
    icon: Baby,
    title: "Child-care focused",
    description: "Matching is built around infant, toddler, and after-school routines.",
  },
  {
    icon: Clock3,
    title: "Trial and replacement",
    description: "Start with a trial and get help with replacement if fit or availability changes.",
  },
  {
    icon: MapPin,
    title: `Local to ${AREA_SERVED_LOCALITY}`,
    description: "Local matching helps with punctuality, reliability, and continuity.",
  },
];

const nannyFaq: LocalProgrammaticTemplateData["faqItems"] = [
  {
    question: "What does a daytime nanny do at home in Pune?",
    answer:
      "A daytime nanny follows your child's routine: feeding support, diapering, naps, supervised play, toddler engagement, and light child-related tasks. They work set hours each day, giving parents a reliable, recurring caregiver.",
  },
  {
    question: "How quickly can I get a nanny matched?",
    answer:
      "Most families receive shortlisted nanny options within one to two days of sharing their requirement. Same-day options exist depending on locality and timing.",
  },
  {
    question: "Can I get a nanny for infants under 12 months?",
    answer:
      "Yes. We match infant-care nannies with experience in newborn routines, bottle feeding, burping, diapering, and calm sleep support.",
  },
  {
    question: "Do you offer trial and replacement support?",
    answer:
      "Yes. A short trial helps the child and family settle with the caregiver. If fit or availability changes, KalyaniCare arranges replacement options as quickly as possible.",
  },
];

function nannyAreaHref(areaSlug: string): string {
  return `/${nannyPrefix}${areaSlug}`;
}

function resolveAreaSlug(programmaticSlug: string): string | null {
  if (!programmaticSlug.startsWith(nannyPrefix)) return null;
  const areaSlug = programmaticSlug.slice(nannyPrefix.length);
  return getAreaBySlug(areaSlug) ? areaSlug : null;
}

export function generateStaticParams() {
  return AREAS.map((area) => ({ programmaticSlug: `${nannyPrefix}${area.slug}` }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { programmaticSlug } = await props.params;
  const areaSlug = resolveAreaSlug(programmaticSlug);
  if (!areaSlug) return {};

  const area = getAreaBySlug(areaSlug);
  if (!area) return {};

  const canonical = getAbsoluteSiteUrl(`/${programmaticSlug}`);
  const title = `Nanny Service in ${area.name}, Pune | ${BRAND_NAME}`;
  const description = `Find a verified daytime nanny in ${area.name}, Pune for infant routines, toddler care, after-school supervision, and recurring home child care. Background-checked, locally matched.`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND_NAME,
      type: "website",
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProgrammaticPage(props: PageProps) {
  const { programmaticSlug } = await props.params;
  const areaSlug = resolveAreaSlug(programmaticSlug);
  if (!areaSlug) notFound();

  const area = getAreaBySlug(areaSlug);
  const service = getServiceBySlug("babysitting");
  if (!area || !service) notFound();

  const canonical = getAbsoluteSiteUrl(`/${programmaticSlug}`);
  const homeUrl = getAbsoluteSiteUrl("/");
  const businessId = `${homeUrl}#localbusiness`;
  const waHref = getWhatsAppHrefWithService(`a daytime nanny in ${area.name}`);

  const schemaName = `Nanny Service in ${area.name}`;
  const schemaDescription = `Verified daytime nanny support for families in ${area.name}, Pune - infant routines, toddler care, and after-school supervision.`;
  const breadcrumbItems: BreadcrumbItem[] = [
    { name: "Home", item: homeUrl },
    { name: "Areas", item: `${homeUrl}#areas` },
    { name: area.name, item: canonical },
  ];

  const templateData: LocalProgrammaticTemplateData = {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Areas", href: "/#areas" },
      { label: area.name },
    ],
    localityLabel: `${area.name}, Pune`,
    h1: `Nanny Service in ${area.name}, Pune`,
    intro: `KalyaniCare Nanny Services helps families in ${area.name} find a reliable daytime nanny for recurring child care at home near ${area.landmark}. We match background-verified caregivers to your infant's routine, toddler's schedule, or after-school supervision needs.`,
    highlights: [
      `Recurring daytime nanny care near ${area.landmark}`,
      "Infant and toddler routine support at home",
      "Background-verified caregiver matching",
      "Trial days and replacement assistance included",
    ],
    blobAsset,
    doodleAsset,
    doodleAlt: `Daytime nanny support in ${area.name}`,
    visualTitle: `Nanny matching in ${area.shortName}`,
    visualDescription: `Tell us your child's age, daily routine, and preferred timings. We shortlist locally-matched nannies for your home.`,
    trustHeading: `Why families in ${area.name} choose ${BRAND_NAME}`,
    trustHighlights,
    faqHeading: "Nanny service FAQs",
    faqItems: nannyFaq,
    sideCtaTag: `Serving ${area.shortName}`,
    sideCtaTitle: `Find a nanny in ${area.name}`,
    sideCtaDescription: `Share your child's age, timings, and home routine. We match you with verified nannies near ${area.name}.`,
    primaryCtaLabel: "Start your enquiry",
    primaryCtaHref: "/#enquiry",
    secondaryCtaLabel: "WhatsApp for quick match",
    secondaryCtaHref: waHref,
    relatedHeading: `More nanny service areas near ${area.name}`,
    relatedLinks: [
      { href: "/services/babysitting", label: "Babysitter & Nanny Services" },
      ...AREAS.filter((nearbyArea) => nearbyArea.slug !== area.slug)
        .slice(0, 4)
        .map((nearbyArea) => ({
          href: nannyAreaHref(nearbyArea.slug),
          label: `Nanny service in ${nearbyArea.name}`,
        })),
    ],
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: BRAND_NAME,
        url: homeUrl,
        telephone: CONTACT_PHONE_E164,
        image: SCHEMA_BUSINESS_IMAGE,
        address: getBusinessPostalAddressJsonLd(),
        geo: getBusinessGeoJsonLd(),
        hasMap: GOOGLE_MAPS_DIRECTIONS_URL,
        openingHours: SCHEMA_OPENING_HOURS,
        priceRange: SCHEMA_PRICE_RANGE,
        aggregateRating: SCHEMA_AGGREGATE_RATING,
        areaServed: SCHEMA_AREA_SERVED.map((name) => ({ "@type": "Place", name })),
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: schemaName,
        serviceType: "Nanny and babysitter services",
        description: schemaDescription,
        keywords: service.keywords.join(", "),
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          priceRange: service.priceRange,
          availability: "https://schema.org/InStock",
          url: canonical,
        },
        provider: { "@id": businessId },
        areaServed: { "@type": "City", name: AREA_SERVED_CITY },
        serviceArea: { "@type": "Place", name: AREA_SERVED_LOCALITY },
        url: canonical,
      },
      {
        "@type": "FAQPage",
        mainEntity: templateData.faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.item,
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1">
          <LocalProgrammaticTemplate data={templateData} />
        </main>
        <Footer />
        <StickyWhatsApp />
      </div>
    </>
  );
}
