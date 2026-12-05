import { SocioTheoryLabSite } from "@/components/socio-theory-lab-site";
import { getRegionalMetadata } from "@/lib/seo";

export const metadata = getRegionalMetadata("au");

export default function AustraliaHomePage() {
  return <SocioTheoryLabSite country="au" />;
}
