import { SocioTheoryLabSite } from "@/components/socio-theory-lab-site";
import { getRegionalMetadata } from "@/lib/seo";

export const metadata = getRegionalMetadata("in");

export default function IndiaHomePage() {
  return <SocioTheoryLabSite />;
}
