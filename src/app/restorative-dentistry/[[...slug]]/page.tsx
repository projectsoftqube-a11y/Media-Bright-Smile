import { isHidden } from "@/content/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { restorativePages } from "@/content/pages/restorative";
import { topicImages as T } from "@/content/topic-images";
import { DraftPageView } from "@/components/draft/draft-page";
import { TreatmentCards } from "@/components/draft/treatment-cards";
import { BASE, DENT, looks } from "@/content/looks/restorative";
import { social } from "@/lib/seo";

/** The 19 Restorative Dentistry pages (sitemap section 05), rendered from their approved drafts. */
export const instant = false;

const urlFor = (slug?: string[]) => (slug?.length ? `${BASE}/${slug.join("/")}` : BASE);

export function generateStaticParams() {
  return Object.keys(restorativePages).map((url) => ({
    slug: url === BASE ? [] : url.slice(BASE.length + 1).split("/"),
  }));
}

export async function generateMetadata({ params }: PageProps<"/restorative-dentistry/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  const page = restorativePages[urlFor(slug)];
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.url },
    ...social(page.url, page.title, page.description),
    // hidden services stay reachable by URL but out of search results (see hiddenPages in site.ts)
    ...(isHidden(page.url) && { robots: { index: false, follow: true } }),
  };
}

export default async function RestorativePage({ params }: PageProps<"/restorative-dentistry/[[...slug]]">) {
  const { slug } = await params;
  const url = urlFor(slug);
  const page = restorativePages[url];
  const look = looks[url];
  if (!page || !look) notFound();

  const underDentures = url.startsWith(`${DENT}/`) || url === `${BASE}/rebase-repairs`;
  const parent = underDentures ? { label: "Dentures", href: DENT } : { label: "Restorative Dentistry", href: BASE };
  const crumbs = [{ label: "Home", href: "/" }, ...(url === BASE ? [] : [parent]), { label: look.name }];

  /* The hub gets photo cards for the six kinds of restorative work after its opening section. */
  const extras =
    url === BASE
      ? {
          0: (
            <TreatmentCards
              eyebrow="Restorative treatments"
              title={
                <>
                  Repair, save or <span className="text-brand-600">replace</span>
                </>
              }
              cards={[
                {
                  title: "Fillings & crowns",
                  text: "Tooth-colored fillings, and crowns made to fit precisely.",
                  href: `${BASE}/dental-crowns`,
                  image: T.crown4,
                },
                {
                  title: "Root canal treatment",
                  text: "Saving a tooth where that is realistic, before anything is removed.",
                  href: `${BASE}/root-canal`,
                  image: T.xray10,
                },
                {
                  title: "Dental implants",
                  text: "Single implants to All-on-X, planned on CBCT 3D imaging.",
                  href: `${BASE}/dental-implants`,
                  image: T.models9,
                },
                {
                  title: "Dental bridges",
                  text: "A fixed replacement anchored on the neighboring teeth.",
                  href: `${BASE}/dental-bridges`,
                  image: T.models5,
                },
                {
                  title: "Dentures",
                  text: "Full, partial, immediate and implant-retained, made and repaired here.",
                  href: DENT,
                  image: T.seniorWoman,
                },
                {
                  title: "Extractions",
                  text: "Tooth extractions and wisdom teeth removal, with replacement options explained.",
                  href: `${BASE}/tooth-extractions`,
                  image: T.surgery3,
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
