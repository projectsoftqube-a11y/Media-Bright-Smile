import { topicImages as T, ctaOf, type TopicImage } from "@/content/topic-images";
import type { DraftLook } from "@/components/draft/draft-page";

/**
 * Hero photo, section photos and look for each page of this route. Kept out of the route so the
 * sitemap and the Open Graph cards (src/lib/seo) use the same hero photo as the page.
 */
export const BASE = "/cosmetic-dentistry";
export const hub = { label: "Cosmetic Dentistry", href: BASE };

export type Look = Omit<DraftLook, "crumbs" | "image" | "imageAlt"> & {
  name: string;
  hero: TopicImage;
  images: (TopicImage | null)[];
};

/* Hero photo, section photos (by draft section order), dark band and CTA photo per page. */
export const looks: Record<string, Look> = {
  [BASE]: {
    name: "Cosmetic Dentistry",
    eyebrow: "Cosmetic dentistry",
    hero: T.smileJoy,
    images: [T.smileCloseup, T.smileGrin, T.cosmeticTools4, T.consultXray4, T.cardPayment5],
    dark: 3,
    ...ctaOf(T.smile8),
  },
  [`${BASE}/invisalign`]: {
    name: "Invisalign",
    eyebrow: "Invisalign clear aligners",
    hero: T.alignerSmile,
    images: [null, T.alignersHands, T.scan3d3, T.consultDesk6, T.smileYoung, T.digitalLab, T.cardPayment6, T.smile7],
    dark: 3,
    ...ctaOf(T.smile9),
  },
  [`${BASE}/teeth-whitening`]: {
    name: "Teeth Whitening",
    eyebrow: "Teeth whitening",
    hero: T.whiteningShade,
    images: [
      null,
      T.smileLips,
      T.alignersHands,
      T.cosmeticTools5,
      T.smile7,
      T.treatmentChair2,
      T.toothache2,
      T.calendar2,
      T.piggyBank2,
    ],
    dark: 4,
    ...ctaOf(T.cosmeticTools6),
  },
  [`${BASE}/dental-bonding`]: {
    name: "Dental Bonding",
    eyebrow: "Dental bonding",
    hero: T.shadeGuide,
    images: [T.smile8, T.treatmentCloseup7, T.smile13, T.veneers, T.calendar3, T.brushingWoman, T.cardPayment7],
    dark: 1,
    ...ctaOf(T.cosmeticTools5),
  },
  [`${BASE}/inlays-onlays`]: {
    name: "Inlays & Onlays",
    eyebrow: "Inlays and onlays",
    hero: T.crown2,
    images: [T.xray5, T.dentistHandpiece, T.scan3d4, T.crown3, T.calendar4],
    dark: 3,
    accent: "Onlays",
    ...ctaOf(T.smile10),
  },
  [`${BASE}/porcelain-veneers`]: {
    name: "Porcelain Veneers",
    eyebrow: "Porcelain veneers",
    hero: T.veneers,
    images: [
      null,
      T.smile9,
      T.scan3d2,
      T.xray6,
      T.cosmeticTools6,
      T.cosmeticTools5,
      T.treatmentCloseup6,
      T.piggyBank3,
      T.consultXray5,
    ],
    dark: 5,
    ...ctaOf(T.cosmeticTools7),
  },
};
