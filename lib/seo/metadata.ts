import type { Metadata } from "next";
import { BRAND_NAME, getAbsoluteSiteUrl } from "../services";
import { CONTACT_PHONE_E164, getBusinessPostalAddressJsonLd } from "../contact";

export function seoMetadata(title: string, description: string, path: string): Metadata {
  const url = getAbsoluteSiteUrl(path);
  return {
    title: { absolute: `${title} | KalyaniCare` }, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: BRAND_NAME, locale: "en_IN", images: [{ url: getAbsoluteSiteUrl("/assets/baby_imgs/3.jpg"), alt: "KalyaniCare nanny care" }] },
    twitter: { card: "summary_large_image", title, description, images: [getAbsoluteSiteUrl("/assets/baby_imgs/3.jpg")] },
  };
}

export function localServiceSchema(name: string, description: string, path: string, locality: string, breadcrumbs: { name: string; path: string }[]) {
  const canonical = getAbsoluteSiteUrl(path);
  const home = getAbsoluteSiteUrl("/");
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "LocalBusiness", "@id": `${home}#localbusiness`, name: BRAND_NAME, url: home, telephone: CONTACT_PHONE_E164, address: getBusinessPostalAddressJsonLd() },
    { "@type": "Service", "@id": `${canonical}#service`, name, description, url: canonical, serviceType: "Nanny and babysitter care at home", provider: { "@id": `${home}#localbusiness` }, areaServed: { "@type": "Place", name: locality, address: { "@type": "PostalAddress", addressLocality: "Pune", postalCode: "411057", addressCountry: "IN" } } },
    { "@type": "BreadcrumbList", itemListElement: breadcrumbs.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: getAbsoluteSiteUrl(item.path) })) },
  ] };
}
