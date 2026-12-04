import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SUPPORTED_COUNTRIES } from "@/lib/countries";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const lastModified = new Date();
  const languages = {
    "en-IN": `${SITE_URL}/in`,
    "en-US": `${SITE_URL}/us`,
    "en-AU": `${SITE_URL}/au`,
  };

  return SUPPORTED_COUNTRIES.map((country) => ({
    url: `${SITE_URL}/${country}`,
    lastModified,
    changeFrequency: "weekly",
    priority: country === "in" ? 1 : 0.9,
    alternates: { languages },
  }));
}
