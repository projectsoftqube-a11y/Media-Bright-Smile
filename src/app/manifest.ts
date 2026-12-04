import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Web app manifest: name, colours and home-screen icons (Android, desktop installs). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}, Dentist in Media, PA`,
    short_name: site.name,
    description: "Family, cosmetic and implant dentistry at 8 N Pennell Rd, Media, PA.",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#009ecb",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
