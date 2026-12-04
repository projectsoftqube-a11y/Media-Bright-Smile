import type { Metadata } from "next";
import { termsOfUse } from "@/content/legal";
import { LegalPage } from "@/components/legal/legal-page";
import { social } from "@/lib/seo";

export const metadata: Metadata = {
  title: termsOfUse.title,
  description: termsOfUse.description,
  alternates: { canonical: "/terms-of-use" },
  ...social("/terms-of-use", `${termsOfUse.title} | Media Brite Smile`, termsOfUse.description),
};

export default function Page() {
  return <LegalPage doc={termsOfUse} />;
}
