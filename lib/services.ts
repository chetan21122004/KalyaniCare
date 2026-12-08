/**
 * Canonical nanny service catalog + SEO payload.
 */

export type ServiceIconKey = "baby" | "heart" | "handHeart";

export type ServiceFaq = { question: string; answer: string };

export type ServiceRecord = {
  slug: string;
  iconKey: ServiceIconKey;
  title: string;
  tag?: string;
  points: string[];
  mobileSummary: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  longDescription: string;
  keywords: string[];
  marathiKeywords: string[];
  relatedSearches: string[];
  priceRange: string;
  searchIntent: "transactional" | "informational" | "mixed";
  faq: ServiceFaq[];
};

export {
  CONTACT_PHONE_DISPLAY_IN,
  CONTACT_PHONE_E164,
  WHATSAPP,
  getWhatsAppHrefWithService,
} from "./contact";

export const BRAND_NAME = "KalyaniCare Nanny Services";
export const AREA_SERVED_CITY = "Pune";
export const AREA_SERVED_LOCALITY = "Pune 411057";

export function getAbsoluteSiteUrl(path = ""): string {
  const pathname = path.startsWith("/") ? path : path ? `/${path}` : "";

  const baseCandidate =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    "https://www.kalyanicare.com";

  const trimmed = baseCandidate.trim();
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const originUrl = new URL(withScheme);
    return `${originUrl.origin}${pathname}`;
  } catch {
    return `https://www.kalyanicare.com${pathname}`;
  }
}

export const SERVICE_SLUGS = ["babysitting"] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const services: readonly ServiceRecord[] = [
  {
    slug: "babysitting",
    iconKey: "baby",
    title: "Babysitter & Nanny",
    tag: "Our Service",
    points: [
      "Home-based nanny care for infants and toddlers at your home",
      "Recurring daily care from a 6-hour minimum booking",
      "Caregiver matching, seven-day observation period, and ongoing placement support",
    ],
    mobileSummary:
      "Home nanny placements for infants and toddlers in Hinjewadi and nearby Pune areas within PIN 411057.",
    headline: "Home Nanny Services in Hinjewadi, Pune",
    metaTitle: "Nanny Service in Hinjewadi, Pune | KalyaniCare",
    metaDescription:
      "Looking for a nanny at home in Hinjewadi, Pune? KalyaniCare helps families arrange recurring infant and toddler care, with caregiver matching and ongoing placement support.",
    longDescription:
      "KalyaniCare helps families in Hinjewadi and nearby Pune areas arrange home-based nanny care for infants and toddlers, with caregiver matching, a seven-day observation period, and ongoing placement support.\n\nWe coordinate placements at your home—not a daycare centre. Before suggesting a caregiver, we discuss your child's age, daily schedule, feeding and nap routine, language preferences, required hours, and any special instructions. The regular minimum booking is six hours per day.\n\nWe review caregiver identity and address details and discuss relevant childcare experience as part of our matching process. Duties are child-focused and agreed in writing before the first working day. Replacement assistance is available when a placement cannot continue, subject to caregiver availability and suitability.",
    keywords: [
      "babysitter Hinjewadi",
      "nanny Hinjewadi",
      "babysitter Wakad",
      "nanny Wakad",
      "babysitter Maan 411057",
      "nanny Marunji 411057",
      "babysitter Pune",
      "nanny Pune",
      "baby sitter near me Pune",
      "infant care nanny Hinjewadi",
      "child caretaker Pune",
      "ayah for baby Pune",
      "aaya for baby Hinjewadi",
      "daytime nanny Pune",
      "after school babysitter Pune",
      "toddler care at home Pune",
      "childcare at home Hinjewadi",
    ],
    marathiKeywords: [
      "bal sangopan bai Pune",
      "baby sambhal wali bai Hinjewadi",
      "lahan mulanche care Pune",
      "aaya bai Pune",
      "aayi bai Hinjewadi",
      "bal palak bai Pune",
      "mulanche pahara Wakad",
    ],
    relatedSearches: [
      "babysitter in Hinjewadi",
      "nanny in Wakad",
      "infant care in 411057",
      "ayah for baby in Pune",
    ],
    priceRange: "From ₹12,000/month nanny salary (6 hrs/day, one child)",
    searchIntent: "mixed",
    faq: [
      {
        question: "What ages do you support?",
        answer:
          "We focus on home-based care for infants and toddlers. Duties are matched to your child's age, routine, feeding needs, nap schedule, and supervision requirements.",
      },
      {
        question: "What is the minimum daily booking?",
        answer:
          "The regular minimum booking is six hours per day. Families can discuss 6-, 8-, 10-, or 12-hour schedules based on caregiver availability and your requirements.",
      },
      {
        question: "How is the nanny's monthly salary calculated?",
        answer:
          "The monthly salary depends on daily working hours and whether care is for one child or twins (for example, one child at 6 hours per day is calculated as 6 × ₹2,000 per month). The family pays the nanny directly. Exact salary and applicable rate are explained before you confirm a placement.",
      },
      {
        question: "What happens during the seven-day observation period?",
        answer:
          "The seven-calendar-day observation period begins on the caregiver's first working day. The family pays the caregiver directly for all days worked. If the family confirms in writing after the observation period that it wishes to continue, the one-time placement fee becomes payable under the agreed terms.",
      },
      {
        question: "Can you guarantee a replacement within 24 or 48 hours?",
        answer:
          "No fixed replacement time is guaranteed. If a placement cannot continue, KalyaniCare can assist with finding another suitable caregiver, subject to availability and suitability.",
      },
    ],
  },
] satisfies readonly ServiceRecord[];

const bySlug = new Map(services.map((s) => [s.slug, s] as const));

export function getServiceBySlug(slug: string): ServiceRecord | undefined {
  return bySlug.get(slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}

export function findServiceSlugByLabel(label: string): string | undefined {
  const l = label.toLowerCase();
  return services.find(
    (s) => l.includes(s.slug) || l.includes(s.title.toLowerCase()) || l.includes("nanny") || l.includes("babysitter"),
  )?.slug;
}
