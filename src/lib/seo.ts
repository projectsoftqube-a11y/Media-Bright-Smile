import type { Metadata } from "next";
import { doctors, isHidden, locations, site } from "@/content/site";
import { getDoctor } from "@/content/doctors";
import { blogPosts } from "@/content/blog";
import { legalDocs, type LegalDoc } from "@/content/legal";
import { getTown } from "@/content/towns";
import { townImages } from "@/content/town-images";
import { topicImages as T } from "@/content/topic-images";
import type { DraftPage } from "@/content/pages/types";
import { cosmeticPages } from "@/content/pages/cosmetic";
import { restorativePages } from "@/content/pages/restorative";
import { preventativePages } from "@/content/pages/preventative";
import { patientInfoPages } from "@/content/pages/patient-info";
import { serviceLocationPages } from "@/content/pages/service-location";
import { looks as cosmeticLooks } from "@/content/looks/cosmetic";
import { looks as restorativeLooks } from "@/content/looks/restorative";
import { looks as preventativeLooks } from "@/content/looks/preventative";
import { looks as patientInfoLooks } from "@/content/looks/patient-info";
import { looks as serviceLocationLooks } from "@/content/looks/service-location";

/**
 * Every public page of the site, once, by its canonical URL (the sitemap address, after the
 * rewrites in next.config.ts). This one list feeds:
 *   - /sitemap.xml          (src/app/sitemap.ts; pages with index: false are left out)
 *   - the share cards       (src/app/og/[key]/route.tsx, 1200x630 JPEG per page, made at build time)
 *   - each page's Open Graph tags (social() below)
 *   - /llms.txt             (src/app/llms.txt/route.ts)
 * A new page needs an entry here, or it gets no sitemap entry and shares with the home card.
 */
export type SeoPage = {
  /** canonical path, e.g. /dentist-swarthmore-pa */
  path: string;
  /** big line on the share card (the page's H1 or a short version of it) */
  heading: string;
  /** small label above the heading on the share card, and the group in llms.txt */
  section: string;
  /** photo on the share card and in the image sitemap (a file under /public) */
  image: string;
  /** one-line summary (meta description), used in llms.txt */
  description: string;
  /** false: the page is noindex, so it stays out of the sitemap and llms.txt */
  index?: boolean;
  /** ISO date the content last changed, when it is known for certain */
  updated?: string;
};

const draft = (
  section: string,
  pages: Record<string, DraftPage>,
  looks: Record<string, { hero: { src: string } }>,
  lookKey: (url: string) => string = (u) => u,
): SeoPage[] =>
  Object.values(pages).map((p) => ({
    path: p.url,
    heading: p.h1,
    section,
    image: looks[lookKey(p.url)]?.hero.src ?? T.officeReception.src,
    description: p.description,
    index: !isHidden(p.url),
  }));

let cache: SeoPage[] | undefined;

export function seoPages(): SeoPage[] {
  if (cache) return cache;
  const pages: SeoPage[] = [
    {
      path: "/",
      heading: "Family, cosmetic and implant dentistry in Media, PA",
      section: "Dentist in Media, PA",
      image: T.officeReception.src,
      description:
        "Family, cosmetic and implant dentistry in Media, PA. Several dentists, 4.9 stars from 375 Google reviews.",
    },

    /* About */
    {
      path: "/about-us",
      heading: "About Media Brite Smile",
      section: "About us",
      image: T.officeBuilding.src,
      description: "Who we are, how we work and the office on N Pennell Rd in Media, PA.",
    },
    ...doctors.map((d): SeoPage => {
      const slug = d.href.split("/").pop()!;
      const profile = getDoctor(slug)?.profile;
      return {
        path: d.href,
        heading: d.name,
        section: "Dentist in Media, PA",
        image: d.image,
        description: profile?.seo.description ?? `${d.name}, dentist at ${site.name} in Media, PA.`,
      };
    }),
    {
      path: "/about-us/meet-the-staff",
      heading: "Meet our dental team",
      section: "About us",
      image: T.officeFrontDesk.src,
      description: "The dentists, hygienists and front-desk team at Media Brite Smile.",
    },
    {
      path: "/about-us/office-tour",
      heading: "Take a tour of our dental office",
      section: "About us",
      image: T.officeOp1.src,
      description: "Photos of the reception, treatment rooms, 3D X-ray room and in-house lab.",
    },
    {
      path: "/about-us/patient-reviews",
      heading: `${site.rating.score.toFixed(1)} stars from ${site.rating.count} Google reviews`,
      section: "Patient reviews",
      image: T.officeWaiting.src,
      description: "What patients say about Media Brite Smile, from Google reviews.",
    },
    {
      path: "/about-us/dental-savings-plan",
      heading: "Dental Savings Plan: no insurance needed",
      section: "Dental savings plan",
      image: T.piggyBank.src,
      description: "The in-house dental savings plan for patients without insurance.",
    },
    {
      path: "/about-us/smile-gallery",
      heading: "Smile gallery",
      section: "About us",
      image: T.smileJoy.src,
      description: "Before and after photos of treatment at Media Brite Smile.",
      index: false,
    },

    /* Treatments and patient information (approved drafts) */
    ...draft("Patient information", patientInfoPages, patientInfoLooks),
    ...draft("Preventative care", preventativePages, preventativeLooks),
    ...draft("Cosmetic dentistry", cosmeticPages, cosmeticLooks),
    ...draft("Restorative dentistry", restorativePages, restorativeLooks),

    /* Contact and offers */
    {
      path: "/contact-us",
      heading: "Visit our dental office in Media, PA",
      section: "Contact us",
      image: T.officeBuilding.src,
      description: `${site.address.full}. Call ${site.phone.display}.`,
    },
    {
      path: "/special-offers",
      heading: "Offers on new patient visits, Invisalign, implants and whitening",
      section: "Special offers",
      image: T.calendar.src,
      description: "Current offers for new patients at Media Brite Smile in Media, PA.",
    },

    /* Areas we serve */
    {
      path: "/areas-we-serve",
      heading: "One office, many neighborhoods",
      section: "Areas we serve",
      image: T.neighborhood.src,
      description: `Patients come from ${site.serviceAreas.join(", ")}, PA.`,
    },
    ...locations.map((l): SeoPage => {
      const town = getTown(l.slug);
      // first chapter photo that shows the practice or a smile, not a car (the drive-time chapter)
      const photo = townImages[l.slug]?.chapters.find((k) => !k.startsWith("driving"));
      return {
        path: l.href,
        heading: town?.h1 ?? `Dentist near ${l.name}, PA`,
        section: "Areas we serve",
        image: photo ? T[photo].src : T.neighborhood.src,
        description: town?.description ?? `Dentist for patients in ${l.name}, PA.`,
      };
    }),
    ...draft("Areas we serve", serviceLocationPages, serviceLocationLooks, (u) => u.slice(1)),

    /* Blog */
    {
      path: "/blog",
      heading: "Plain answers to the questions patients ask",
      section: "Dental blog",
      image: T.readingDocuments.src,
      description: "Articles from the dental team at Media Brite Smile.",
      index: blogPosts.length > 0,
    },
    ...blogPosts.map((p): SeoPage => ({
      path: `/blog/${p.slug}`,
      heading: p.seoTitle ?? p.title,
      section: p.category,
      image: p.image.src,
      description: p.description,
      updated: p.date,
    })),

    /* Policies */
    ...legalDocs.map((d): SeoPage => ({
      path: d.href,
      heading: d.title,
      section: "Policies",
      image: T.paperwork.src,
      description: d.description,
      index: !d.pending,
    })),
    {
      path: "/sitemap",
      heading: "Every page on the site, in one place",
      section: "Sitemap",
      image: T.writingDocuments.src,
      description: "All the pages on mediabritesmile.com, by topic.",
    },
  ];

  const seen = new Set<string>();
  for (const p of pages) {
    if (seen.has(p.path)) throw new Error(`seo.ts: ${p.path} is listed twice`);
    if (p.path.includes("_")) throw new Error(`seo.ts: ${p.path} has "_", which ogKey() uses as "/"`);
    seen.add(p.path);
  }
  cache = pages;
  return pages;
}

export const seoPage = (path: string) => seoPages().find((p) => p.path === path);

/** Full URL for a path on the live site. The home page has no trailing slash, like its canonical. */
export const absoluteUrl = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

/** "/" -> "home", "/about-us/office-tour" -> "about-us_office-tour" */
export const ogKey = (path: string) => (path === "/" ? "home" : path.slice(1).replace(/\//g, "_"));
export const pathFromOgKey = (key: string) => (key === "home" ? "/" : `/${key.replace(/_/g, "/")}`);

/** The listed page a path shares its card with: itself, else its nearest listed parent (/blog/page/2 -> /blog), else home. */
const cardPage = (path: string) =>
  seoPage(path) ??
  seoPages()
    .filter((p) => p.path !== "/" && path.startsWith(`${p.path}/`))
    .sort((a, b) => b.path.length - a.path.length)[0] ??
  seoPage("/")!;

/** The share card image for a page. */
export const ogImageUrl = (path: string) => `/og/${ogKey(cardPage(path).path)}.jpg`;

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Open Graph tags for a page. Next merges metadata shallowly, so a page that sets openGraph
 * replaces the root layout's whole openGraph object: this always gives the full set (site name,
 * locale, type, URL and the page's own share card), never a partial one.
 */
export function social(
  path: string,
  title: string,
  description: string,
  article?: { publishedTime: string; section?: string },
): Pick<Metadata, "openGraph"> {
  const card = cardPage(path);
  const image = { url: ogImageUrl(path), ...OG_SIZE, type: "image/jpeg", alt: `${card.heading}, ${site.name}` };
  const base = { siteName: site.name, locale: "en_US", url: path, title, description, images: [image] };
  return {
    openGraph: article
      ? { ...base, type: "article", publishedTime: article.publishedTime, section: article.section }
      : { ...base, type: "website" },
  };
}

/** Title, description, canonical and share card for a policy page; noindex while it still waits for the practice's wording. */
export function legalMetadata(doc: LegalDoc): Metadata {
  return {
    title: doc.metaTitle ? { absolute: doc.metaTitle } : doc.title,
    description: doc.description,
    alternates: { canonical: doc.href },
    ...social(doc.href, doc.metaTitle ?? `${doc.title} | ${site.name}`, doc.description),
    ...(doc.pending ? { robots: { index: false, follow: true } } : {}),
  };
}
