import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CurrentYear } from "@/components/layout/current-year";
import { MobileCta } from "@/components/layout/mobile-cta";
import { BackToTop } from "@/components/layout/back-to-top";
import { OfferTab } from "@/components/layout/offer-tab";
import { site } from "@/content/site";
import { OG_SIZE, ogImageUrl } from "@/lib/seo";
import "./globals.css";

/**
 * Google Tag Manager on production builds only: not in `next dev`, and not on Vercel preview
 * deploys (VERCEL_ENV=preview), so test visits stay out of the analytics. It loads after the page
 * is interactive (next/script afterInteractive), so it never delays the first paint or the LCP image.
 */
const loadGtm = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Family, Cosmetic & Implant Dentist in Media, PA`,
    template: `%s | ${site.name}`,
  },
  description:
    "Family, cosmetic and implant dentistry in Media, PA. Several dentists, 4.9 stars from 375 Google reviews. Call (610) 566-2711 to book.",
  keywords: [
    "dentist Media PA",
    "family dentist Media",
    "dental implants Media PA",
    "Invisalign Media PA",
    "cosmetic dentist",
    "emergency dentist Media PA",
  ],
  // Fallback for any page without its own: no og:url here (it would point every such page at the
  // home page). Each page sets its full set with social() from src/lib/seo.ts.
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: ogImageUrl("/"), ...OG_SIZE, type: "image/jpeg", alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  // Google Search Console ownership (HTML tag method); keep while the property is verified
  // Google Business Profile website verification sits beside it; keep both after verifying
  verification: {
    google: "VU7qKbFujCW51BmIbY9qYYL09TaU8jgDAdMQT6l0COc",
    // Google has issued four tokens (Dec 2026); any of them may be the one the profile checks
    other: {
      "business-profile-verification": [
        "RtykMIuFkU2Im1S0O5vfidBOv5RZbfAWM-zW-9Yhbu8",
        "XyYy60rCa7lnqpjESRyOFxWpzbNznZUvq3TrcdwWY1g",
        "kF37LWO_6TKr3rbCW_8s_yAqwMYj49uVBpunofWr7vg",
        "zGg4ym-yT4y24GsfgqSP4XL7eHkvoiKSSQG5I-ppVYM",
      ],
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#009ecb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jakarta.variable}>
      {loadGtm && <GoogleTagManager gtmId={site.gtmId} />}
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to main content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          {/* Own Suspense boundaries (nothing suspends): React hydrates these separately, in short tasks */}
          <Suspense>
            <Footer year={<CurrentYear />} />
          </Suspense>
          <Suspense>
            <MobileCta />
            <OfferTab />
            <BackToTop />
          </Suspense>
        </SmoothScroll>
      </body>
    </html>
  );
}
