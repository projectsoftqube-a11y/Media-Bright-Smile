import { doctors, membership, site } from "@/content/site";
import { absoluteUrl, seoPages, type SeoPage } from "@/lib/seo";

/**
 * /llms.txt (llmstxt.org): a plain-text guide to the site for AI answer engines (ChatGPT,
 * Perplexity, Claude, Gemini). Key facts first, then every indexable page by topic with its
 * one-line summary. Built from the same data as the pages, so it never disagrees with them.
 */

const hours = site.hours.map((h) => `${h.day}: ${h.closed ? "closed" : `${h.open} to ${h.close}`}`).join("; ");

const order = [
  "Dentist in Media, PA",
  "About us",
  "Patient reviews",
  "Patient information",
  "Dental savings plan",
  "Special offers",
  "Preventative care",
  "Cosmetic dentistry",
  "Restorative dentistry",
  "Areas we serve",
  "Contact us",
];

function sections(pages: SeoPage[]) {
  const groups = new Map<string, SeoPage[]>();
  for (const p of pages) {
    const name = p.path.startsWith("/blog") ? "Dental blog" : p.section;
    groups.set(name, [...(groups.get(name) ?? []), p]);
  }
  const rank = (s: string) => {
    const i = order.indexOf(s);
    return i === -1 ? order.length + (s === "Dental blog" ? 0 : 1) : i;
  };
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(
      ([name, list]) =>
        `## ${name === "Policies" || name === "Sitemap" ? "Optional: " + name : name}\n\n` +
        list.map((p) => `- [${p.heading}](${absoluteUrl(p.path)}): ${p.description}`).join("\n"),
    );
}

export function GET() {
  const pages = seoPages().filter((p) => p.index !== false);
  const text = [
    `# ${site.name}`,
    `> ${site.name} is a family, cosmetic and implant dental practice at ${site.address.full} (Delaware County), with several dentists under one roof. Rated ${site.rating.score.toFixed(1)} stars from ${site.rating.count} Google reviews.`,
    [
      "Key facts:",
      `- Address: ${site.address.full}, United States`,
      `- Phone: ${site.phone.display}`,
      `- Email: ${site.email.display}`,
      `- Hours: ${hours}`,
      `- Dentists: ${doctors.map((d) => `${d.name}, ${d.credential}`).join("; ")}`,
      `- Request an appointment online: ${absoluteUrl(site.bookingHref)}`,
      `- No insurance: in-house Dental Savings Plan from $${membership.prices[0].price} a year (${absoluteUrl("/about-us/dental-savings-plan")})`,
      `- Patients come from Media and nearby towns: ${site.serviceAreas.join(", ")}`,
      `- Google reviews: ${site.gbp}`,
    ].join("\n"),
    ...sections(pages),
  ].join("\n\n");

  return new Response(`${text}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
