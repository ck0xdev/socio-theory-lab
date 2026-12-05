export const WHATSAPP_URL = "https://wa.me/919819689663";
export const EMAIL_ADDRESS = "sociotheorylab02@gmail.com";
export const MAPS_URL = "https://maps.app.goo.gl/iK29oLoTJ9pPLkFb8?g_st=iwb";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#shift", label: "90 Days" },
  { href: "#work", label: "Results" },
  { href: "#onboarding", label: "Process" },
  { href: "#team", label: "Co Founders" },
  { href: "#faqs", label: "FAQs" },
  { href: "#location", label: "Location" },
] as const;

export const HERO_METRICS = [
  { value: "+10,875%", label: "Peak reach growth" },
  { value: "380,957", label: "Ad plays delivered" },
  { value: "369,142", label: "Campaign reach" },
] as const;

export const ROSTER_CLIENTS = [
  "Eurasia Capital Services",
  "Zuvius Life Sciences",
  "ASKKd Kandivali",
  "Panayaa",
  "Vastra Varan",
  "KalaPur Accessories",
  "Rabbary",
  "Victoria Sports Academy",
  "Eshva Jewels",
  "Jhalak Jewels",
  "Luxur",
  "Plank and Palette",
  "Vastu with Nilam",
  "Arambh Realty",
] as const;

export const SHIFT_STUCK_ITEMS = [
  "Inconsistent visibility",
  "Lack of direction & DIY confusion",
  "Trend-chasing without differentiation",
  "Posting without building",
] as const;

export const SHIFT_TARGET_ITEMS = [
  "Clear, consistent cross-platform presence",
  "Repeatable growth systems",
  "Revenue-focused strategy",
  "Loyal audience & clear direction",
] as const;

export const STATS = [
  { label: "Growth in reach", value: "+10,875%" },
  { label: "Growth in insights", value: "+1,140%" },
  { label: "Growth in insights", value: "+394%" },
  { label: "Growth in insights", value: "+646%" },
  { label: "Ad plays", value: "380,957" },
  { label: "Reach", value: "369,142" },
] as const;

export type ReviewItem = {
  chip: string;
  author: string;
  excerpt: string;
  fullQuote: string;
};

export const REVIEWS: readonly ReviewItem[] = [
  {
    chip: "A",
    author: "Archhana Parikh — Eurasia Capital Services",
    excerpt:
      "Unwavering dedication, creativity in content presentation, ability to illustrate facts succinctly, and relentless pursuit of increasing our Instagram reach and engagement.",
    fullQuote:
      "Working with Socio Theory Lab has been an incredibly pleasant experience. Her unwavering dedication, creativity in content presentation, ability to illustrate facts succinctly, openness to suggestions, positive attitude, and relentless pursuit of increasing our Instagram account's reach and engagement make her the perfect choice for anyone seeking a social media professional.",
  },
  {
    chip: "Z",
    author: "Zuvius Life Sciences",
    excerpt:
      "They understood our brand vision clearly — from creative reels and graphics to managing our social media ads, everything was handled professionally and on time.",
    fullQuote:
      "Working with Socio Theory Lab for our social media management and ad campaigns was a great experience. Their team understood our brand vision clearly and created engaging content that aligned perfectly with our industry. From creative reels and graphics to managing our social media ads, everything was handled professionally and on time. Their creativity, strategy, and dedication helped us strengthen our digital presence. We truly appreciate the support and look forward to continued collaboration with Socio Theory Lab.",
  },
  {
    chip: "A",
    author: "ASKKd Kandivali",
    excerpt:
      "They present our food, ambience, and brand in a way that connects online, bringing in the right food influencers to increase our Instagram reach.",
    fullQuote:
      "We are currently working with Socio Theory Lab for our social media management and influencer collaborations, and the experience has been excellent. Their team understands how to present our food, ambience, and brand in a way that connects with our audience online. From creating engaging content to bringing in the right food influencers for collaborations, they consistently help us increase our reach and visibility on Instagram. We appreciate their creativity, professionalism, and ongoing support in growing our digital presence.",
  },
  {
    chip: "P",
    author: "Panayaa",
    excerpt:
      "Their content and influencer partnerships have helped us reach more people and strengthen our restaurant's online presence.",
    fullQuote:
      "We are working with Socio Theory Lab for our social media management and influencer collaborations. Their team understands how to showcase our food and restaurant experience creatively on Instagram. Their content and influencer partnerships have helped us reach more people and strengthen our online presence. We appreciate their creativity and consistent support.",
  },
  {
    chip: "V",
    author: "Vastra Varan",
    excerpt:
      "Their content strategy and consistency have helped us maintain a strong aesthetic and build better visibility and engagement on Instagram.",
    fullQuote:
      "We are working with Socio Theory Lab for our social media management, and the experience has been great. Their team understands how to present our clothing collections creatively and maintain a strong aesthetic for our brand online. Their content strategy and consistency have helped us build better visibility and engagement on Instagram.",
  },
  {
    chip: "K",
    author: "KalaPur Accessories",
    excerpt:
      "They showcase our jewellery designs in a stylish, engaging way that has improved our brand visibility and audience connection.",
    fullQuote:
      "We are working with Socio Theory Lab for our social media management, and the experience has been wonderful. Their team understands how to showcase our jewellery designs in a stylish and engaging way on Instagram. Their creative content and consistency have helped us improve our brand visibility and connect better with our audience online.",
  },
  {
    chip: "R",
    author: "Rabbary",
    excerpt:
      "They showcase our 92.5 real silver jewellery in a premium, engaging way that has strengthened our online visibility.",
    fullQuote:
      "We are working with Socio Theory Lab for our social media management, and the experience has been great. Their team understands how to showcase our 92.5 real silver jewellery in a premium and engaging way on Instagram. Their creative content and consistency have helped us improve our brand visibility and connect better with our audience online.",
  },
  {
    chip: "V",
    author: "Victoria Sports Academy",
    excerpt:
      "Creative content that showcases our training sessions and coaching programs, helping us connect with more students and sports enthusiasts.",
    fullQuote:
      "We are working with Socio Theory Lab for our social media management, and the experience has been excellent. Their team understands how to showcase our training sessions, sports facilities, and coaching programs in an engaging way on Instagram. Their creative content has helped us improve our online visibility and connect with more students and sports enthusiasts. We truly appreciate their professionalism and consistent support.",
  },
];

export type OnboardingStep = {
  num: string;
  word: string;
  title: string;
  narrative: string;
  outcome: string;
};

export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  {
    num: "01",
    word: "Connect",
    title: "Discovery Call",
    narrative:
      "We start by listening deeply to your brand story, audience, and commercial ambitions — before proposing a single tactic.",
    outcome: "Shared clarity on goals & brand voice",
  },
  {
    num: "02",
    word: "Understand",
    title: "Account Review & Market Research",
    narrative:
      "We audit your existing social channels, content performance, and market positioning to find where high-leverage growth is hiding.",
    outcome: "Channel audit & competitor benchmark",
  },
  {
    num: "03",
    word: "Plan",
    title: "Proposal Submission according to your requirements",
    narrative:
      "You receive a custom roadmap built around your requirements — no cookie-cutter retainers, only what moves your brand forward.",
    outcome: "Custom scope, timeline & growth targets",
  },
  {
    num: "04",
    word: "Commit",
    title: "Proposal Acceptance",
    narrative:
      "Once approved, we lock in communication channels, creative assets, and KPIs so our team feels like an extension of yours.",
    outcome: "Seamless onboarding & team alignment",
  },
  {
    num: "05",
    word: "Map",
    title: "Action Plan Development",
    narrative:
      "We translate strategy into an actionable editorial calendar, reel scripts, shoot schedules, and campaign architecture.",
    outcome: "Complete content calendar & ad roadmap",
  },
  {
    num: "06",
    word: "Launch",
    title: "Execution",
    narrative:
      "Lights, edits, reels, influencers, and targeted ads go live on schedule — turning your brand story into consistent visibility.",
    outcome: "Consistent publishing & active campaigns",
  },
  {
    num: "07",
    word: "Refine",
    title: "Analysis & Strategy Refining",
    narrative:
      "Every post and ad feeds back into data-led refinements — doubling down on winning formats for compounding reach and ROI.",
    outcome: "Monthly insights & compounding ROI",
  },
];

export const FOUNDERS = [
  {
    name: "Anshul Chokshi",
    role: "Co-Founder · The Execution Genie",
    bio: "Always reliable and calm under pressure — Anshul keeps deadlines on track, coordinates delivery, and gets things done without drama.",
    image: "/assets/Anshul.jpeg",
    imageWidth: 1252,
    imageHeight: 1600,
    imageClassName: "founder-img-anshul",
  },
  {
    name: "Dhwani",
    role: "Co-Founder · Vision Holder & HOD of Strategy",
    bio: "Former lawyer turned Life & mindset coach and brand-builder, Dhwani leads campaign strategy — sharp when needed, thoughtful always.",
    image: "/assets/Dhwani.jpeg",
    imageWidth: 853,
    imageHeight: 1280,
    imageClassName: "founder-img-dhwani",
  },
] as const;

export const FAQS = [
  {
    q: "We have a small budget. Can you still help?",
    a: "Yes. We tailor strategies to make small budgets work efficiently.",
    defaultOpen: true,
  },
  {
    q: "We've tried marketing before and it didn't work. Why is this different?",
    a: "We pair clear strategy with disciplined execution rather than isolated posts.",
  },
  {
    q: "We already have an in-house team. Do we still need you?",
    a: "We work alongside your team to add strategic direction and execution capacity.",
  },
  {
    q: "Is it too early to invest in marketing?",
    a: "Building brand visibility early establishes positioning before you scale.",
  },
  {
    q: "Do you run paid ads?",
    a: "Yes, backed by clear targeting so ad spend stays measurable.",
  },
  {
    q: "We're a small business. Is that okay?",
    a: "Yes. We scale campaigns as your business grows.",
  },
  {
    q: "Can you show proof of results?",
    a: "Yes. We share campaign dashboards, insights, and client outcomes.",
  },
] as const;

export type PackageTier = {
  index: string;
  name: string;
  tagline: string;
  prices: { us: string; au: string };
  period: string;
  idealFor: string;
  included: readonly string[];
  outcomes: readonly string[];
  featured?: boolean;
};

export const RETAINER_PACKAGES: readonly PackageTier[] = [
  {
    index: "01",
    name: "Launch",
    tagline: "Build your online presence",
    prices: { us: "$300", au: "A$425" },
    period: "/ Month",
    idealFor: "Startups, local businesses & personal brands starting their digital journey.",
    included: [
      "16 Content Pieces/Month (7 Reels | 3 Static | 3 Carousels | 3 Stories)",
      "Instagram, Facebook",
      "Content Strategy & Calendar",
      "Script Guidance & Caption Writing",
      "Hashtag Research & Scheduling",
      "Monthly Performance Report",
      "Meta Ads Management (10% of Ad Spend)",
    ],
    outcomes: [
      "Professional Social Media Presence",
      "Consistent Content",
      "Improved Brand Awareness",
      "Increased Engagement",
    ],
  },
  {
    index: "02",
    name: "Growth",
    tagline: "Grow your audience & generate leads",
    prices: { us: "$399", au: "A$525" },
    period: "/ Month",
    idealFor: "Businesses ready to increase visibility and generate quality inquiries.",
    included: [
      "21 Content Pieces/Month (10 Reels | 3 Static | 4 Carousels | 4 Stories)",
      "Instagram, Facebook, LinkedIn",
      "Instagram DM Automation Setup",
      "Content Strategy & Audience Research",
      "Script Writing, Caption & Hashtag Research",
      "Content Scheduling & Publishing",
      "Monthly Analytics Report",
      "Meta Ads Management (10% of Ad Spend)",
    ],
    outcomes: [
      "Higher Reach",
      "Better Engagement",
      "More Profile Visits",
      "Increased Leads & Inquiries",
      "Stronger Brand Positioning",
    ],
  },
  {
    index: "03",
    name: "Accelerate",
    tagline: "Scale your brand with strategic marketing",
    prices: { us: "$730", au: "A$1,050" },
    period: "/ Month",
    idealFor: "Established businesses that want authority, lead generation, and consistent growth.",
    included: [
      "29 Premium Content Pieces/Month (15 Reels | 4 Static | 5 Carousels | 5 Stories)",
      "Instagram, Facebook, LinkedIn, YouTube",
      "Website Management",
      "Influencer Management",
      "3 Reel Boosting Campaigns",
      "Competitor Analysis (3 Competitors)",
      "Detailed Monthly Analytics + Strategy Call",
      "Meta Ads Management (5% of Ad Spend)",
    ],
    outcomes: [
      "Strong Personal / Business Brand",
      "Higher Quality Leads",
      "Better Conversion Rate",
      "Increased Website Traffic",
      "Improved Brand Authority",
    ],
  },
  {
    index: "04",
    name: "Empire",
    tagline: "Your complete outsourced marketing team",
    prices: { us: "$1,450", au: "A$2,100" },
    period: "/ Month",
    idealFor: "Businesses ready to dominate their industry through complete digital marketing.",
    featured: true,
    included: [
      "30+ Premium Content Pieces/Month (20 Reels | 5 Carousels | 5 Stories)",
      "Instagram, Facebook, LinkedIn, YouTube",
      "Complete Website Management (3 Landing Pages)",
      "Influencer Management",
      "7 Reel Boosting Campaigns",
      "Competitor Analysis (5 Competitors)",
      "Advanced Performance Dashboard",
      "Complete Meta Ads Management (Included)",
    ],
    outcomes: [
      "Predictable Lead Generation",
      "Premium Brand Positioning",
      "Multi-Platform Growth",
      "Higher Sales Opportunities",
      "Complete Marketing Ecosystem",
    ],
  },
];

export const WEBSITE_PACKAGE = {
  index: "05",
  name: "Website",
  tagline: "High-converting websites & custom digital builds",
  prices: { us: "$175", au: "A$275" },
  prefix: "Starting From",
  idealFor: "Brands needing a fast, conversion-focused website or a tailored custom web build.",
  quotationNote:
    "Custom websites, multi-page builds, e-commerce, and advanced interactive features are scoped and quoted separately based on your exact requirements.",
  included: [
    "Responsive Starter Website / Landing Page",
    "Mobile-First UI & Clean Navigation",
    "On-Page SEO & Fast Load Performance",
    "Lead Capture & WhatsApp / Contact Integration",
  ],
  outcomes: [
    "Conversion-Ready Online Presence",
    "Tailored Scope & Custom Quotation",
    "Seamless Alignment With Paid & Organic Campaigns",
  ],
} as const;

export const WORKING_HOURS = [
  { dayIndex: 1, day: "Monday", hours: "9:30 AM–7:30 PM" },
  { dayIndex: 2, day: "Tuesday", hours: "9:30 AM–7:30 PM" },
  { dayIndex: 3, day: "Wednesday", hours: "9:30 AM–7:30 PM" },
  { dayIndex: 4, day: "Thursday", hours: "9:30 AM–7:30 PM" },
  { dayIndex: 5, day: "Friday", hours: "9:30 AM–7:30 PM" },
  { dayIndex: 6, day: "Saturday", hours: "11:30 AM–6:30 PM" },
  { dayIndex: 0, day: "Sunday", hours: "Closed" },
] as const;
