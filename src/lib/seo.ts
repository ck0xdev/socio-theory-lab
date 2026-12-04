import type { Metadata } from "next";
import { EMAIL_ADDRESS, FAQS, FOUNDERS, MAPS_URL, WHATSAPP_URL } from "@/data/site-content";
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
  "Socio Theory Lab is a full-stack brand strategy and digital marketing agency providing branding, website design, social media content, reels, influencer collaborations, and paid ads.";

export const SITE_KEYWORDS = [
  "Socio Theory Lab",
  "brand strategy agency",
  "digital marketing agency",
  "social media management",
  "content creation agency",
  "short-form video marketing",
  "Instagram reels production",
  "influencer marketing agency",
  "performance marketing",
  "paid ads management",
  "brand positioning",
  "brand identity design",
  "website design and development",
  "creative campaign strategy",
  "full-stack marketing agency",
  "growth marketing",
];

const REGION_LOCALES: Record<CountryCode, { ogLocale: string }> = {
  in: { ogLocale: "en_IN" },
  us: { ogLocale: "en_US" },
  au: { ogLocale: "en_AU" },
};

export function getRegionalMetadata(country: CountryCode): Metadata {
  const region = REGION_LOCALES[country];
  const canonicalPath = `/${country}`;

  return {
    title: { absolute: SITE_TITLE },
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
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
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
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
        alternateName: "STL",
        description: SITE_DESCRIPTION,
        inLanguage: "en",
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
        founder: FOUNDERS.map((f) => ({
          "@type": "Person",
          name: f.name,
          jobTitle: f.role,
        })),
        knowsAbout: [
          "Brand Strategy",
          "Brand Identity & Positioning",
          "Website Design & Development",
          "Social Media Management",
          "Content Creation & Video Production",
          "Influencer Marketing & Collaborations",
          "Performance Marketing & Paid Advertising",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Brand & Growth Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Build Your Brand",
                description: "Branding, positioning strategy, and website design.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Create & Grow",
                description: "Content creation, reels, visual production, and social media management.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Expand Your Reach",
                description: "Influencer marketing collaborations and audience expansion campaigns.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Turn Traffic Into Revenue",
                description: "Targeted paid ads and performance marketing focused on measurable ROI.",
              },
            },
          ],
        },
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
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
