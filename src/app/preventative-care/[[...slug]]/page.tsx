import { isHidden } from "@/content/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preventativePages } from "@/content/pages/preventative";
import { topicImages as T } from "@/content/topic-images";
import { DraftPageView } from "@/components/draft/draft-page";
import { TreatmentCards } from "@/components/draft/treatment-cards";
import { BASE, GUM, TMJ, looks } from "@/content/looks/preventative";
import { social } from "@/lib/seo";

/**
 * The 18 Preventative Care pages (sitemap section 03), rendered from their approved drafts.
 * TMJ lives at /tmj-tmd-treatment-media-pa (its sitemap URL) through a rewrite to /preventative-care/tmj.
 */
export const instant = false;

/* /preventative-care/tmj is the internal path behind the /tmj-tmd-treatment-media-pa rewrite */
const urlFor = (slug?: string[]) => {
  if (!slug?.length) return BASE;
  if (slug.length === 1 && slug[0] === "tmj") return TMJ;
  return `${BASE}/${slug.join("/")}`;
};

export function generateStaticParams() {
  return Object.keys(preventativePages).map((url) => ({
    slug: url === BASE ? [] : url === TMJ ? ["tmj"] : url.slice(BASE.length + 1).split("/"),
  }));
}

export async function generateMetadata({ params }: PageProps<"/preventative-care/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  const page = preventativePages[urlFor(slug)];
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

export default async function PreventativePage({ params }: PageProps<"/preventative-care/[[...slug]]">) {
  const { slug } = await params;
  const url = urlFor(slug);
  const page = preventativePages[url];
  const look = looks[url];
  if (!page || !look) notFound();

  const parent = url.startsWith(`${GUM}/`)
    ? { label: "Gum Disease Treatment", href: GUM }
    : { label: "Preventative Care", href: BASE };
  const crumbs = [{ label: "Home", href: "/" }, ...(url === BASE ? [] : [parent]), { label: look.name }];

  /* The hub gets photo cards for the six areas of preventative care after its opening section. */
  const extras =
    url === BASE
      ? {
          0: (
            <TreatmentCards
              eyebrow="Preventative care"
              title={
                <>
                  Six ways we keep problems <span className="text-brand-600">small</span>
                </>
              }
              cards={[
                {
                  title: "Check-ups & cleanings",
                  text: "Exam, cleaning, X-rays when due and an oral cancer screening.",
                  href: `${BASE}/teeth-cleaning-and-check-ups`,
                  image: T.hygiene7,
                },
                {
                  title: "Gum disease treatment",
                  text: "Deep cleaning, Arestin and maintenance visits.",
                  href: GUM,
                  image: T.hygiene8,
                },
                {
                  title: "Children's dentistry",
                  text: "First visits, check-ups, fluoride and sealants.",
                  href: `${BASE}/child-dentistry`,
                  image: T.kids6,
                },
                {
                  title: "Night guards",
                  text: "Custom guards for grinding and clenching.",
                  href: `${BASE}/night-guards`,
                  image: T.headache,
                },
                {
                  title: "Screening & X-rays",
                  text: "Oral cancer screening, digital X-rays and scanning.",
                  href: `${BASE}/oral-cancer-screenings`,
                  image: T.mouthMirrorExam,
                },
                {
                  title: "Emergency dentistry",
                  text: "Call and we will tell you how soon you need to be seen.",
                  href: `${BASE}/emergency-dentistry`,
                  image: T.treatmentCloseup,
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
