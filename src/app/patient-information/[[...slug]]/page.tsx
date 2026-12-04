import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { patientInfoPages } from "@/content/pages/patient-info";
import { DraftPageView } from "@/components/draft/draft-page";
import { topicImages as T, type TopicImage } from "@/content/topic-images";
import { BASE, hub, looks } from "@/content/looks/patient-info";
import { social } from "@/lib/seo";

/** All 13 Patient Info pages (sitemap section 02), rendered from their approved drafts. */
export const instant = false;

/* Topic photo per section (same order as the draft's sections; null = section without a photo). */
const sectionImages: Record<string, (TopicImage | null)[]> = {
  [BASE]: [T.calendar5, T.consultDesk7, T.cardPayment8, T.formSigning, T.comfort6, null, null],
  [`${BASE}/services`]: [
    null,
    T.treatmentChair3,
    T.treatmentCloseup7,
    T.cosmeticTools4,
    T.modelExplain,
    T.models6,
    T.jaw,
    T.toothache3,
    null,
  ],
  [`${BASE}/why-choose-us`]: [T.consultXray6, T.treatmentPatient, T.piggyBank4, null],
  [`${BASE}/new-patients`]: [null, T.consultDesk2, T.comfort3, T.medications, T.cardPayment9, T.consultXray7],
  [`${BASE}/insurance-payment-options`]: [null, T.piggyBank5, T.readingDocuments],
  [`${BASE}/care-credit`]: [T.cardPayment3, T.models7, T.writingDocuments, T.insurance3, T.piggyBank6],
  [`${BASE}/care-and-comfort`]: [T.phoneCall4, T.consultDesk3, T.comfort4, T.dentistHandpiece, T.infection3],
  [`${BASE}/care-and-comfort/infection-control`]: [T.infection4, null, T.dentistMask, T.treatmentChair4],
  [`${BASE}/care-and-comfort/advanced-technology`]: [T.scan3d3, T.xray7, T.xray8, null],
  [`${BASE}/scheduling`]: [null, T.phoneCall2, null, T.toothache4, T.forms4],
  [`${BASE}/patient-registration`]: [T.forms5, T.medicationOrganizer, T.paperwork, T.forms6],
  [`${BASE}/patient-education`]: [null, null, T.brushing4, T.insurance4],
  [`${BASE}/care-and-comfort/home-instructions`]: [
    T.toothache5,
    T.fillingDrill,
    T.treatmentCloseup6,
    T.brushing5,
    T.comfort5,
    T.phoneCall3,
  ],
};

const urlFor = (slug?: string[]) => (slug?.length ? `${BASE}/${slug.join("/")}` : BASE);

export function generateStaticParams() {
  return Object.keys(patientInfoPages).map((url) => ({
    slug: url === BASE ? [] : url.slice(BASE.length + 1).split("/"),
  }));
}

export async function generateMetadata({ params }: PageProps<"/patient-information/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  const page = patientInfoPages[urlFor(slug)];
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.url },
    ...social(page.url, page.title, page.description),
  };
}

export default async function PatientInfoPage({ params }: PageProps<"/patient-information/[[...slug]]">) {
  const { slug } = await params;
  const url = urlFor(slug);
  const page = patientInfoPages[url];
  const look = looks[url];
  if (!page || !look) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    ...(look.parent && look.parent.href !== BASE ? [hub, look.parent] : look.parent ? [hub] : []),
    { label: look.name },
  ];

  return (
    <DraftPageView
      page={page}
      look={{ ...look, crumbs, image: look.hero.src, imageAlt: look.hero.alt, images: sectionImages[url] }}
    />
  );
}
