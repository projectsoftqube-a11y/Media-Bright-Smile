import { hipaaNotice } from "@/content/legal";
import { legalMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = legalMetadata(hipaaNotice);

export default function Page() {
  return <LegalPage doc={hipaaNotice} />;
}
