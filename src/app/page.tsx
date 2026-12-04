import { Hero } from "@/components/sections/hero";
import { AtAGlance } from "@/components/sections/at-a-glance";
import { Services } from "@/components/sections/services";
import { Signature } from "@/components/sections/signature";
import { Wellness } from "@/components/sections/wellness";
import { Technology } from "@/components/sections/technology";
import { Doctors } from "@/components/sections/doctors";
import { Comfort } from "@/components/sections/comfort";
import { Offers } from "@/components/sections/offers";
import { Reviews } from "@/components/sections/reviews";
import { Faq } from "@/components/sections/faq";
import { Visit } from "@/components/sections/visit";
import { Suspense } from "react";
import type { Metadata } from "next";
import { doctors, faqs, site } from "@/content/site";
import { social } from "@/lib/seo";

/* Title and description word for word from the approved Home draft v2. */
const description =
  "Family, cosmetic and implant dentistry in Media, PA. Several dentists, 4.9 stars from 375 Google reviews. Call (610) 566-2711 to book.";
export const metadata: Metadata = {
  title: { absolute: "Dentist in Media, PA | Media Brite Smile" },
  description,
  alternates: { canonical: "/" },
  ...social("/", "Dentist in Media, PA | Media Brite Smile", description),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // every page's WebPage node points here with isPartOf (src/lib/schema.tsx)
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-US",
      publisher: { "@id": `${site.url}/#dentist` },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: site.url,
      name: "Dentist in Media, PA | Media Brite Smile",
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#dentist` },
    },
    {
      "@type": "Dentist",
      "@id": `${site.url}/#dentist`,
      name: site.name,
      url: site.url,
      telephone: "+1-610-566-2711",
      email: site.email.display,
      image: `${site.url}/images/office/office-5.jpg`,
      logo: `${site.url}/images/brand/logo.png`,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.zip,
        addressCountry: "US",
      },
      geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
      description:
        "Media Brite Smile is a family, cosmetic and implant dental practice at 8 N Pennell Rd in Media, Pennsylvania, serving Delaware County.",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "08:00",
          closes: "17:00",
        },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday"], opens: "08:00", closes: "14:00" },
      ],
      areaServed: [
        { "@type": "AdministrativeArea", name: "Delaware County, Pennsylvania" },
        ...["Media", ...site.serviceAreas].map((a) => ({ "@type": "City", name: `${a}, PA` })),
      ],
      hasMap: site.social.google,
      sameAs: [site.social.google, site.social.facebook, site.social.yelp],
      employee: doctors.map((d) => ({
        "@type": "Person",
        name: d.name,
        honorificSuffix: d.credential,
        jobTitle: "Dentist",
        url: `${site.url}${d.href}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      {/* Each section below the hero is its own Suspense boundary. Nothing here suspends (the HTML
          is identical); the boundaries let React hydrate the page section by section, in separate
          short tasks with the browser free in between, instead of one long block of main-thread work
          (Total Blocking Time). */}
      {[AtAGlance, Services, Signature, Wellness, Technology, Doctors, Comfort, Offers, Reviews, Faq, Visit].map(
        (Section, i) => (
          <Suspense key={i}>
            <Section />
          </Suspense>
        ),
      )}
    </>
  );
}
