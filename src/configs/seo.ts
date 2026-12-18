// Per-route <title>, meta description, and canonical URL. Read at runtime by
// RouteMeta (client-side navigation) and at build time by scripts/prerender.mjs
// (static HTML for crawlers), so both always agree. Keep titles ~60 chars and
// descriptions ~155.

export const SITE_URL = "https://pinedavictor.com";
export const SITE_NAME = "Victor Pineda";
export const OG_IMAGE = `${SITE_URL}/images/victor-pineda.jpeg`;

export type RouteSeo = {
  path: string;
  title: string;
  description: string;
  // Absolute URL for og:image; the site default when left out.
  image?: string;
  // Extra JSON-LD for the page (e.g. an Article for a guide).
  jsonLd?: object;
};

export const seoRoutes: RouteSeo[] = [
  {
    path: "/",
    title: "Victor Pineda | Software Engineer & Founder, Dreamlike Digital",
    description:
      "Software engineer and founder of Dreamlike Digital. I build software, make art, and travel, then share free trip guides with the real costs."
  },
  {
    path: "/building",
    title: "Building Software & Select Client Work | Victor Pineda",
    description:
      "What I'm building: web apps, open source like vexal, and experiments. Need something built? I take on select projects through Dreamlike Digital."
  },
  {
    path: "/projects",
    title: "Projects: Web Apps, Open Source & Tools | Victor Pineda",
    description:
      "Web apps, open-source tools, and experiments I've built, including vexal.io, zvite.io, and Durtles, a Python CLI for batch file processing."
  },
  {
    path: "/references",
    title: "Client References | Victor Pineda",
    description:
      "What clients say about working with Victor Pineda, software engineer and founder of Dreamlike Digital."
  },
  {
    path: "/travel",
    title: "Travel Videos: Iraq, Taiwan, Vietnam & More | Victor Pineda",
    description:
      "Travel videos from Iraq, Taiwan, Vietnam's Cao Bang Loop, Thailand, and Puerto Rico, with routes, safety tips, and where to stay."
  },
  {
    path: "/travel-guides",
    title: "Travel Guides That Scare Your Mom | Victor Pineda",
    description:
      "Free travel guides from trips I've actually taken: Iraq, Taiwan, Japan and Colombia, with real costs, honest ratings, and where I'd eat."
  }
];

export const canonicalUrl = (path: string) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

// The fields of a guide (src/content/guides/*.json) that its SEO needs. Kept
// structural so scripts/prerender.mjs can pass plain parsed JSON.
type GuideSeoInput = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  date: string;
  place: string;
  cover: { src: string };
  heroImage?: { src: string };
};

export const guidePath = (slug: string) => `/travel-guides/${slug}`;

export const guideSeo = (guide: GuideSeoInput): RouteSeo => {
  const image = `${SITE_URL}/guides/${guide.slug}/${(guide.heroImage ?? guide.cover).src}`;
  return {
    path: guidePath(guide.slug),
    title: guide.seoTitle,
    description: guide.seoDescription,
    image,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.seoDescription,
      image,
      datePublished: guide.date,
      author: { "@type": "Person", name: SITE_NAME, url: `${SITE_URL}/` },
      contentLocation: { "@type": "Place", name: guide.place },
      mainEntityOfPage: canonicalUrl(guidePath(guide.slug))
    }
  };
};

// Unknown paths render the NotFound page; dist/404.html is prerendered from it.
export const notFoundSeo: RouteSeo = {
  path: "/this-page-does-not-exist",
  title: "Page Not Found | Victor Pineda",
  description: "This page doesn't exist. Head home to see what Victor Pineda is building."
};

// Structured data telling Google which Victor Pineda this site is about.
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Victor Pineda",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Dreamlike Digital",
    url: "https://dreamlikedigital.com"
  },
  sameAs: [
    "https://www.linkedin.com/in/pinedavictor095/",
    "https://github.com/PinedaVictor",
    "https://www.youtube.com/@vicblvd",
    "https://dreamlikedigital.com",
    "https://www.vexal.io",
    "https://buymeacoffee.com/victorpineda"
  ]
};
