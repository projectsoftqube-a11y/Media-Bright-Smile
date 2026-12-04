import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceLocationPages } from "@/content/pages/service-location";
import { DraftPageView } from "@/components/draft/draft-page";
import { looks } from "@/content/looks/service-location";
import { social } from "@/lib/seo";

/**
 * The 9 Service + Location pages (sitemap section 07). Served at their sitemap URLs,
 * e.g. /dental-implants-swarthmore-pa, through a rewrite in next.config.ts.
 */
export const instant = false;

export function generateStaticParams() {
  return Object.keys(looks).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-area/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = serviceLocationPages[`/${slug}`];
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.url },
    ...social(page.url, page.title, page.description),
  };
}

export default async function ServiceLocationPage({ params }: PageProps<"/service-area/[slug]">) {
  const { slug } = await params;
  const page = serviceLocationPages[`/${slug}`];
  const look = looks[slug];
  if (!page || !look) notFound();

  const crumbs = [{ label: "Home", href: "/" }, look.parent, { label: look.name }];
  return <DraftPageView page={page} look={{ ...look, crumbs, image: look.hero.src, imageAlt: look.hero.alt }} />;
}
