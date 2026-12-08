import type { Metadata } from "next";
import { AREAS } from "@/lib/areas";
import BlogSection from "@/app/components/site/BlogSection";
import About from "@/app/components/site/About";
import Areas from "@/app/components/site/Areas";
import EnquirySection from "@/app/components/site/EnquirySection";
import FinalCTA from "@/app/components/site/FinalCTA";
import Footer from "@/app/components/site/Footer";
import Hero from "@/app/components/site/Hero";
import Navbar from "@/app/components/site/Navbar";
import Process from "@/app/components/site/Process";
import Services from "@/app/components/site/Services";
import StickyWhatsApp from "@/app/components/site/StickyWhatsApp";
import Testimonials from "@/app/components/site/Testimonials";
import TrustSection from "@/app/components/site/TrustSection";
import {
  GOOGLE_MAPS_DIRECTIONS_URL,
  getBusinessGeoJsonLd,
  getBusinessPostalAddressJsonLd,
  CONTACT_PHONE_E164,
} from "@/lib/contact";
import {
  BRAND_NAME,
  getAbsoluteSiteUrl,
} from "@/lib/services";
import {
  SCHEMA_OPENING_HOURS,
  SCHEMA_PRICE_RANGE,
  SCHEMA_BUSINESS_IMAGE,
  SCHEMA_AREA_SERVED,
} from "@/lib/schema";

const canonical = getAbsoluteSiteUrl("/");

export const metadata: Metadata = {
  title: {
    absolute: "Nanny Service in Hinjewadi, Pune | KalyaniCare",
  },
  description:
    "Looking for a nanny at home in Hinjewadi, Pune? KalyaniCare helps families arrange recurring infant and toddler care, with caregiver matching and ongoing placement support.",
  alternates: {
    canonical,
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${canonical}#organization`,
        name: BRAND_NAME,
        url: canonical,
        telephone: CONTACT_PHONE_E164,
      },
      {
        "@type": "WebSite",
        "@id": `${canonical}#website`,
        name: BRAND_NAME,
        url: canonical,
        inLanguage: "en-IN",
      },
      {
        "@type": "LocalBusiness",
        "@id": `${canonical}#localbusiness`,
        name: BRAND_NAME,
        url: canonical,
        telephone: CONTACT_PHONE_E164,
        description:
          "KalyaniCare helps families in Hinjewadi and nearby Pune areas arrange home-based nanny care for infants and toddlers, with caregiver matching, a seven-day observation period, and ongoing placement support.",
        image: SCHEMA_BUSINESS_IMAGE,
        address: getBusinessPostalAddressJsonLd(),
        geo: getBusinessGeoJsonLd(),
        hasMap: GOOGLE_MAPS_DIRECTIONS_URL,
        openingHours: SCHEMA_OPENING_HOURS,
        priceRange: SCHEMA_PRICE_RANGE,
        areaServed: SCHEMA_AREA_SERVED.map((name) => ({ "@type": "Place", name })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <TrustSection />
          <Services />
          <Process />
          <About />
          <Areas />
          <Testimonials />
          <BlogSection />
          <EnquirySection areas={AREAS.map((area) => area.name)} />
          <FinalCTA />
        </main>
        <Footer />
        <StickyWhatsApp />
      </div>
    </>
  );
}
