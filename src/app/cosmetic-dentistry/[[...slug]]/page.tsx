import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cosmeticPages } from "@/content/pages/cosmetic";
import { topicImages as T } from "@/content/topic-images";
import { DraftPageView } from "@/components/draft/draft-page";
import { TreatmentCards } from "@/components/draft/treatment-cards";
import { BASE, hub, looks } from "@/content/looks/cosmetic";
import { social } from "@/lib/seo";

/** The 6 Cosmetic Dentistry pages (sitemap section 04), rendered from their approved drafts. */
export const instant = false;

const urlFor = (slug?: string[]) => (slug?.length ? `${BASE}/${slug.join("/")}` : BASE);

export function generateStaticParams() {
  return Object.keys(cosmeticPages).map((url) => ({
    slug: url === BASE ? [] : url.slice(BASE.length + 1).split("/"),
  }));
}

export async function generateMetadata({ params }: PageProps<"/cosmetic-dentistry/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  const page = cosmeticPages[urlFor(slug)];
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.url },
    ...social(page.url, page.title, page.description),
  };
}

export default async function CosmeticPage({ params }: PageProps<"/cosmetic-dentistry/[[...slug]]">) {
  const { slug } = await params;
  const url = urlFor(slug);
  const page = cosmeticPages[url];
  const look = looks[url];
  if (!page || !look) notFound();

  const crumbs = [{ label: "Home", href: "/" }, ...(url === BASE ? [] : [hub]), { label: look.name }];

  /* The hub gets a photo card grid of the five treatments after "Cosmetic Dentistry Treatments". */
  const extras =
    url === BASE
      ? {
          2: (
            <TreatmentCards
              eyebrow="The treatments"
              title={
                <>
                  Five ways to change <span className="text-brand-600">how your smile looks</span>
                </>
              }
              cards={[
                {
                  title: "Invisalign",
                  text: "Clear aligners with Dr. Zan Chaudhary, who is Invisalign certified.",
                  href: `${BASE}/invisalign`,
                  image: T.alignersHands,
                  tag: "$1,000 off",
                },
                {
                  title: "Teeth Whitening",
                  text: "Professional whitening with a $249 take-home kit included.",
                  href: `${BASE}/teeth-whitening`,
                  image: T.smileLips,
                  tag: "$100 off",
                },
                {
                  title: "Porcelain Veneers",
                  text: "Porcelain shaped to change color, shape and alignment.",
                  href: `${BASE}/porcelain-veneers`,
                  image: T.cosmeticTools7,
                },
                {
                  title: "Dental Bonding",
                  text: "Tooth-colored resin for chips and small gaps.",
                  href: `${BASE}/dental-bonding`,
                  image: T.whiteningShade,
                },
                {
                  title: "Inlays & Onlays",
                  text: "Lab-made porcelain for more than a filling, less than a crown.",
                  href: `${BASE}/inlays-onlays`,
                  image: T.crown5,
                },
              ]}
            />
          ),
        }
      : undefined;

  return (
    <DraftPageView page={page} look={{ ...look, crumbs, image: look.hero.src, imageAlt: look.hero.alt, extras }} />
  );
}
