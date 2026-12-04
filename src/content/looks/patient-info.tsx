import { SavingsAndPayment } from "@/components/page/savings-payment";
import { topicImages as T, ctaOf, type TopicImage } from "@/content/topic-images";
import type { DraftLook } from "@/components/draft/draft-page";

/**
 * Hero photo, section photos and look for each page of this route. Kept out of the route so the
 * sitemap and the Open Graph cards (src/lib/seo) use the same hero photo as the page.
 */
export const BASE = "/patient-information";

export const hub = { label: "Patient Information", href: BASE };
export const cc = { label: "Care & Comfort", href: `${BASE}/care-and-comfort` };

/* Photo, eyebrow and dark band per page. Hero and CTA photos differ on every page. */
export type Look = Omit<DraftLook, "crumbs" | "image" | "imageAlt"> & {
  parent?: { label: string; href: string };
  name: string;
  hero: TopicImage;
};

export const looks: Record<string, Look> = {
  [BASE]: {
    name: "Patient Information",
    eyebrow: "Patient information",
    hero: T.formReview,
    ...ctaOf(T.forms4),
    dark: 4,
  },
  [`${BASE}/services`]: {
    name: "Our Dental Services",
    parent: hub,
    eyebrow: "Our dental services",
    hero: T.treatmentChair,
    ...ctaOf(T.smile11),
    dark: 8,
  },
  [`${BASE}/why-choose-us`]: {
    name: "Why Choose Us",
    parent: hub,
    eyebrow: "Why choose us",
    hero: T.examTools5,
    ...ctaOf(T.smile12),
    dark: 2,
    accent: "Media Brite Smile",
  },
  [`${BASE}/new-patients`]: {
    name: "New Patients",
    parent: hub,
    eyebrow: "New patients",
    hero: T.consultDesk,
    ...ctaOf(T.smile13),
    dark: 2,
  },
  [`${BASE}/insurance-payment-options`]: {
    name: "Insurance & Payment Options",
    parent: hub,
    eyebrow: "Insurance & payment",
    hero: T.cardPayment,
    ...ctaOf(T.smile14),
    dark: 2,
    // section 2: Dental Savings Plan + payment options (client copy, Nov 2026); it replaced the
    // "How Billing Works" and "Dentist Payment Options" text sections, which said the same things
    extras: { 0: <SavingsAndPayment /> },
  },
  [`${BASE}/care-credit`]: {
    name: "CareCredit",
    parent: hub,
    eyebrow: "CareCredit financing",
    hero: T.piggyBank,
    ...ctaOf(T.happyPatient1),
    dark: 3,
    accent: "CareCredit",
  },
  [`${BASE}/care-and-comfort`]: {
    name: "Care & Comfort",
    parent: hub,
    eyebrow: "Care & comfort",
    hero: T.patientRelaxed,
    ...ctaOf(T.happyPatient2),
    dark: 2,
    accent: "Nervous Patients",
  },
  [`${BASE}/care-and-comfort/infection-control`]: {
    name: "Infection Control",
    parent: cc,
    eyebrow: "Infection control",
    hero: T.glovesMask,
    ...ctaOf(T.infection3),
    dark: 1,
    accent: "Safe",
  },
  [`${BASE}/care-and-comfort/advanced-technology`]: {
    name: "Advanced Technology",
    parent: cc,
    eyebrow: "Advanced technology",
    hero: T.officeCbct,
    ...ctaOf(T.happyPatient3),
    dark: 3,
    accent: "Why It Matters to You",
  },
  [`${BASE}/scheduling`]: {
    name: "Request an Appointment",
    parent: hub,
    eyebrow: "Request an appointment",
    primary: { label: "Fill Out the Request Form", href: "#s-1" },
    hero: T.phoneCall,
    ...ctaOf(T.happyPatient4),
    dark: 3,
  },
  [`${BASE}/patient-registration`]: {
    name: "Patient Registration",
    parent: hub,
    eyebrow: "Patient registration",
    hero: T.formSigning,
    ...ctaOf(T.forms4),
    dark: 1,
    accent: "Forms",
  },
  [`${BASE}/patient-education`]: {
    name: "Patient Education",
    parent: hub,
    eyebrow: "Patient education",
    hero: T.readingDocuments,
    ...ctaOf(T.insurance5),
    dark: 1,
    accent: "Library",
  },
  [`${BASE}/care-and-comfort/home-instructions`]: {
    name: "Home Care Instructions",
    parent: cc,
    eyebrow: "Home care instructions",
    hero: T.brushingMan,
    ...ctaOf(T.brushing8),
    dark: 5,
    accent: "Home Care Instructions",
  },
};
