import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import { locations, site } from "@/content/site";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { WordReveal } from "@/components/motion/split-words";
import { Reveal } from "@/components/motion/reveal";
import { AreaFinder } from "@/components/location/area-finder";
import { Visit } from "@/components/sections/visit";
import { absoluteUrl, social } from "@/lib/seo";
import { JsonLd, pageSchema } from "@/lib/schema";

const title = "Areas We Serve in Delaware County, PA | Media Brite Smile";
const description = `Family, cosmetic and implant dentistry at ${site.address.full}, for patients from Swarthmore, Springfield, Wallingford and ${site.serviceAreas.length - 3} more Delaware County towns.`;

/* Served at /areas-we-serve (rewrite); /locations itself redirects there, so the canonical is the sitemap URL. */
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/areas-we-serve" },
  ...social("/areas-we-serve", title, description),
};

const stats = [
  { value: String(locations.length), label: "Communities served" },
  { value: site.rating.score.toFixed(1), label: `Rating from ${site.rating.count} reviews`, star: true },
];

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={pageSchema({
          path: "/areas-we-serve",
          name: title,
          description,
          type: "CollectionPage",
          crumbs: [{ label: "Home", href: "/" }, { label: "Areas We Serve" }],
          extra: [
            {
              "@type": "ItemList",
              itemListElement: locations.map((l, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `Dentist near ${l.name}, PA`,
                url: absoluteUrl(l.href),
              })),
            },
          ],
        })}
      />
      <section
        className="relative overflow-hidden bg-pearl pt-30 pb-14 lg:pt-36 lg:pb-20"
        aria-labelledby="locations-title"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 size-160 rounded-full glow-blob text-brand-200/50"
        />
        <div className="relative container-site">
          {/* ---------- intro ---------- */}
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Eyebrow>Areas We Serve</Eyebrow>
              <WordReveal as="h1" id="locations-title" className="mt-6 text-display-lg font-bold">
                One office, <span className="text-brand-600">many</span> neighborhoods
              </WordReveal>
            </div>
            <Reveal className="lg:col-span-5" delay={0.2}>
              <p className="text-lg leading-relaxed">
                Patients across Delaware County and Philadelphia visit our office at {site.address.full} for family,
                cosmetic and implant dentistry. Pick your town to see the route.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line min-[480px]:grid-cols-2">
              {stats.map((s) => (
                <div key={s.label} className="flex items-center gap-4 bg-white px-6 py-5">
                  <dt className="text-sm leading-snug text-body">{s.label}</dt>
                  <dd className="order-first flex items-center gap-1.5 text-3xl font-bold tracking-tight text-ink tabular-nums sm:text-4xl">
                    {s.value}
                    {s.star && <Star className="size-5 fill-amber-400 text-amber-400" aria-hidden="true" />}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* ---------- town picker + live route ---------- */}
          <Reveal className="mt-6" y={50}>
            <AreaFinder />
          </Reveal>

          {/* ---------- the office ---------- */}
          <Reveal className="mt-6">
            <div className="grid grid-cols-1 overflow-hidden rounded-4xl bg-white ring-1 ring-line sm:rounded-5xl md:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-60 md:min-h-80">
                <Image
                  src="/images/office/office-41.jpg"
                  alt="The Media Brite Smile office building"
                  fill
                  sizes="(min-width:768px) 55vw, 100vw"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-bold tracking-[0.16em] text-brand-600 uppercase">Our office</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                  Every town leads to <span className="text-brand-600">{site.address.street}</span>
                </h2>
                <p className="mt-4 flex items-start gap-2 text-lg leading-relaxed">
                  <MapPin className="mt-1 size-5 shrink-0 text-brand-500" aria-hidden="true" />
                  {site.address.full}
                </p>
                <a
                  href={site.email.href}
                  className="mt-2 inline-flex min-h-11 items-center gap-2 self-start text-lg font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700"
                >
                  <Mail className="size-5 shrink-0 text-brand-500" aria-hidden="true" />
                  {site.email.display}
                </a>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href={site.address.directions} target="_blank" rel="noopener">
                    Get directions
                  </Button>
                  <Button href={site.phone.href} variant="outline" icon={<Phone className="size-4" />}>
                    {site.phone.display}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <Visit />
    </>
  );
}
