import type { Metadata } from "next";
import { EMAIL_ADDRESS, MAPS_URL, WHATSAPP_URL } from "@/data/site-content";
import type { CountryCode } from "@/lib/countries";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && URL.canParse(raw)) {
    return raw.replace(/\/+$/, "");
  }
  return "https://sociotheorylab.com";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Socio Theory Lab";
export const SITE_TITLE = "Socio Theory Lab — Brand Strategy & Digital Marketing Agency";
export const SITE_DESCRIPTION =
  "Charged with ideas. Powered by strategy. Brand building, content, influencer partnerships, and performance marketing across India, the UAE, the US, Australia, and remotely.";

const REGION_CONFIG: Record<
  CountryCode,
  {
    hreflang: string;
    ogLocale: string;
    regionLabel: string;
    description: string;
  }
> = {
  in: {
    hreflang: "en-IN",
    ogLocale: "en_IN",
    regionLabel: "India & UAE",
    description:
      "Charged with ideas. Powered by strategy. Brand building, content creation, influencer marketing, and paid media for ambitious brands across India and the UAE.",
  },
  us: {
    hreflang: "en-US",
    ogLocale: "en_US",
    regionLabel: "United States",
    description:
      "Charged with ideas. Powered by strategy. Full-stack brand positioning, content engines, and performance marketing for high-growth teams in the United States.",
  },
  au: {
    hreflang: "en-AU",
    ogLocale: "en_AU",
    regionLabel: "Australia",
    description:
      "Charged with ideas. Powered by strategy. Brand strategy, short-form video, and measurable paid growth for modern brands across Australia.",
  },
};

export function getRegionalMetadata(country: CountryCode): Metadata {
  const region = REGION_CONFIG[country];
  const canonicalPath = `/${country}`;

  return {
    title: `${SITE_NAME} (${region.regionLabel}) — Brand Strategy & Digital Marketing`,
    description: region.description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        "en-IN": "/in",
        "en-US": "/us",
        "en-AU": "/au",
        "x-default": "/in",
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: region.ogLocale,
      url: canonicalPath,
      title: `${SITE_NAME} — Brand Strategy & Digital Marketing`,
      description: region.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} — Brand Strategy & Digital Marketing`,
      description: region.description,
    },
  };
}

export function getStructuredDataJson(): string {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/in`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: ["en-IN", "en-US", "en-AU"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/in`,
        logo: `${SITE_URL}/assets/logo.png`,
        image: `${SITE_URL}/opengraph-image`,
        email: EMAIL_ADDRESS,
        telephone: "+91-98196-89663",
        founder: [
          { "@type": "Person", name: "Anshul Chokshi" },
          { "@type": "Person", name: "Dhwani" },
        ],
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Australia" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:30",
            closes: "19:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "11:30",
            closes: "18:30",
          },
        ],
        sameAs: [WHATSAPP_URL, MAPS_URL],
        description: SITE_DESCRIPTION,
      },
    ],
  };

  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
