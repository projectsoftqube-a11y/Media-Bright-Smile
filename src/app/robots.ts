import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * /robots.txt. Search engines and AI answer engines (ChatGPT search, Perplexity, Claude,
 * Gemini, Copilot) may read every public page; that is how the practice gets cited in AI answers.
 * /dev/ is the local email preview (404 in production). The share cards under /og/ stay open:
 * X and other link-preview bots honour robots.txt.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dev/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
