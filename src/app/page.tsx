import type { Metadata } from "next";
import { CountryRedirect } from "@/components/ui/country-redirect";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: "/in" },
};

export default function Home() {
  return <CountryRedirect />;
}
