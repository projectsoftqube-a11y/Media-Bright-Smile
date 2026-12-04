import type { MetadataRoute } from "next";
import { absoluteUrl, seoPages } from "@/lib/seo";

/**
 * /sitemap.xml: every indexable page at its canonical URL, from the one page list in src/lib/seo.ts.
 * noindex pages (hidden services, pending policies, the smile gallery) are left out. Each entry
 * carries the page photo (image sitemap); lastmod only where the date is known (blog posts).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return seoPages()
    .filter((p) => p.index !== false)
    .map((p) => ({
      url: absoluteUrl(p.path),
      ...(p.updated && { lastModified: p.updated }),
      images: [absoluteUrl(p.image)],
    }));
}
