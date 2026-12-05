import { SocioTheoryLabSite } from "@/components/socio-theory-lab-site";
import { getRegionalMetadata } from "@/lib/seo";

export const metadata = getRegionalMetadata("us");

export default function UsHomePage() {
  return <SocioTheoryLabSite country="us" />;
}
