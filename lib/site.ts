/**
 * Central content + brand data for the Platfourm site.
 * All copy here is grounded in the company profile (PDF) — no invented claims.
 * Reused by the homepage today and the About / Projects / Services / Contact
 * pages later.
 */

export const site = {
  name: "Platfourm",
  // Used only for absolute URLs in metadata; update to the production domain.
  url: "https://platfourm.com",
  tagline: "Building from concept to completion.",
  description:
    "Platfourm is an Australian construction company delivering new builds, renovations, extensions and commercial fitouts across residential, aged care, education and aviation — from concept to completion.",
  founded: 2016,
} as const;

export const contact = {
  director: "Samuel Wilton",
  role: "Managing Director",
  phoneDisplay: "0407 033 938",
  phoneHref: "tel:+61407033938",
  email: "info@platfourm.com",
  emailHref: "mailto:info@platfourm.com",
  website: "www.platfourm.com",
  location: "New South Wales, Australia",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
] as const;

export const stats = [
  { value: "2016", label: "Established", sub: "Founded by Samuel Wilton" },
  { value: "Decades", label: "Of experience", sub: "Across our team" },
  { value: "6", label: "Sectors delivered", sub: "Private & public" },
  { value: "100%", label: "Australian owned", sub: "& operated" },
] as const;

export type Service = {
  title: string;
  blurb: string;
  icon: string; // key handled by the ServiceIcon component
};

export const services: Service[] = [
  {
    title: "New Builds",
    blurb:
      "End-to-end management of new residential and commercial builds — concept, design approval, construction and handover.",
    icon: "build",
  },
  {
    title: "Renovations & Extensions",
    blurb:
      "Remodelling internal spaces and adding to existing homes — kitchens, bathrooms, bedrooms, carports and more.",
    icon: "renovate",
  },
  {
    title: "Commercial Fitouts",
    blurb:
      "Office, hospitality and retail fitouts — including bespoke joinery and detailed fixed-furniture installations.",
    icon: "fitout",
  },
  {
    title: "Aged Care & Healthcare",
    blurb:
      "Sensitive, compliant construction and fitouts for aged-care facilities and healthcare environments.",
    icon: "care",
  },
  {
    title: "Education & Childcare",
    blurb:
      "Schools and childcare centres — refurbishments, acoustic linings and purpose-built learning spaces.",
    icon: "education",
  },
  {
    title: "Disability Housing (SDA)",
    blurb:
      "Specialist Disability Accommodation built to NDIS design standards for safe, accessible living.",
    icon: "access",
  },
];

export const sectors = [
  "Residential",
  "Commercial",
  "Aged Care",
  "Education",
  "Airports",
  "Disability Housing (SDA)",
  "Public Sector",
] as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Only set when the location is confirmed; omitted otherwise. */
  location?: string;
  summary: string;
  scope: string[];
  cover: string;
  gallery: string[];
  featured?: boolean;
};

const img = (slug: string, file: string) => `/images/projects/${slug}/${file}`;

export const projects: Project[] = [
  {
    slug: "new-build-duplex-mudgee",
    title: "New Build Duplex",
    category: "Residential · New Build",
    location: "Mudgee, NSW",
    summary:
      "Platfourm was entrusted with the full management of this duplex — handling every stage from concept and design approval through construction, subdivision and final completion.",
    scope: ["Concept & design approval", "Full construction", "Subdivision", "Handover"],
    cover: img("new-build-duplex-mudgee", "cover.webp"),
    gallery: [
      img("new-build-duplex-mudgee", "01.webp"),
      img("new-build-duplex-mudgee", "02.webp"),
      img("new-build-duplex-mudgee", "03.webp"),
      img("new-build-duplex-mudgee", "04.webp"),
      img("new-build-duplex-mudgee", "05.webp"),
      img("new-build-duplex-mudgee", "06.webp"),
    ],
    featured: true,
  },
  {
    slug: "residential-renovation",
    title: "Residential Renovation & Extension",
    category: "Residential · Renovation",
    summary:
      "A full remodel of every internal space — including the bathroom, kitchen and bedrooms — completed with a new carport and a fresh, modern street presence.",
    scope: ["Internal remodel", "Kitchen & bathroom", "Re-roofing", "New carport"],
    cover: img("residential-renovation", "cover.webp"),
    gallery: [
      img("residential-renovation", "01.webp"),
      img("residential-renovation", "02.webp"),
      img("residential-renovation", "03.webp"),
    ],
    featured: true,
  },
  {
    slug: "sydney-airport-terminal",
    title: "Sydney Airport — T2 Food Court",
    category: "Commercial · Aviation",
    location: "Sydney Airport, NSW",
    summary:
      "Charger upgrade and fixed-joinery works through the T2 terminal food court — delivered within a live, high-traffic airport environment.",
    scope: ["Charger upgrade", "Bench joinery", "Live environment works"],
    cover: img("sydney-airport-terminal", "cover.webp"),
    gallery: [
      img("sydney-airport-terminal", "01.webp"),
      img("sydney-airport-terminal", "02.webp"),
    ],
    featured: true,
  },
  {
    slug: "genesian-theatre",
    title: "Genesian Theatre",
    category: "Commercial · Heritage Fitout",
    summary:
      "A warm, detailed fitout pairing rich timber wall panelling with deep-teal feature walls and a striking brass-toned balustrade.",
    scope: ["Timber panelling", "Feature joinery", "Balustrade", "Fitout"],
    cover: img("genesian-theatre", "cover.webp"),
    gallery: [
      img("genesian-theatre", "01.webp"),
      img("genesian-theatre", "02.webp"),
      img("genesian-theatre", "03.webp"),
    ],
    featured: true,
  },
  {
    slug: "redland-grammar-school",
    title: "Redland Grammar School",
    category: "Education · Fitout",
    location: "Cremorne, NSW",
    summary:
      "Refurbishment of learning spaces with new acoustic wall linings and pinboards — refreshing classrooms and corridors with bold colour.",
    scope: ["Acoustic linings", "Pinboards", "Classroom refurbishment"],
    cover: img("redland-grammar-school", "cover.webp"),
    gallery: [
      img("redland-grammar-school", "01.webp"),
      img("redland-grammar-school", "02.webp"),
      img("redland-grammar-school", "03.webp"),
    ],
  },
  {
    slug: "kindalin-childcare",
    title: "Kindalin Childcare",
    category: "Education · Childcare",
    location: "Rouse Hill, NSW",
    summary:
      "Bespoke timber joinery throughout a childcare centre — including a sculptural curved feature stair and screen crafted for play and discovery.",
    scope: ["Bespoke joinery", "Feature stair & screen", "Childcare fitout"],
    cover: img("kindalin-childcare", "cover.webp"),
    gallery: [
      img("kindalin-childcare", "01.webp"),
      img("kindalin-childcare", "02.webp"),
      img("kindalin-childcare", "03.webp"),
      img("kindalin-childcare", "04.webp"),
      img("kindalin-childcare", "05.webp"),
    ],
  },
  {
    slug: "elanora-aged-care",
    title: "Elanora Aged Care",
    category: "Aged Care · Fitout",
    summary:
      "Joinery, kitchenette and a welcoming dining fitout for an aged-care facility — calm, warm and built for everyday comfort.",
    scope: ["Joinery", "Kitchenette", "Dining fitout"],
    cover: img("elanora-aged-care", "cover.webp"),
    gallery: [
      img("elanora-aged-care", "01.webp"),
      img("elanora-aged-care", "02.webp"),
    ],
  },
];

export type ProcessStep = {
  no: string;
  title: string;
  blurb: string;
};

export const processSteps: ProcessStep[] = [
  {
    no: "01",
    title: "Concept",
    blurb:
      "We start with your brief and vision — listening first, then shaping a plan that's open, collaborative and realistic.",
  },
  {
    no: "02",
    title: "Design & Approval",
    blurb:
      "We coordinate design documentation, approvals and (where needed) subdivision so the project is ready to build.",
  },
  {
    no: "03",
    title: "Construction",
    blurb:
      "Our team and trusted trades deliver quality workmanship on schedule, with clear communication throughout.",
  },
  {
    no: "04",
    title: "Completion & Handover",
    blurb:
      "We finish to a high standard and hand over a result that goes above and beyond what you expected.",
  },
];
