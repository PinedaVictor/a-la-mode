// A travel guide: one JSON file per trip in src/content/guides/<slug>.json,
// photos in public/guides/<slug>/. The site page (/travel-guides/<slug>), the
// index card, the prerendered HTML, and the beehiiv post
// (scripts/guides/build-beehiiv.mjs) are all generated from it.

export type GuideImage = {
  // File name inside public/guides/<slug>/
  src: string;
  alt: string;
};

export type GuideItem = {
  name: string;
  // Small label above the name, e.g. "My #1", "Dessert", "Stay".
  tag?: string;
  // 1-10. Leave out when the trip didn't rate things.
  rating?: number;
  price?: string;
  body: string;
  bullets?: string[];
  image?: GuideImage;
  // Google Maps search query; renders a "Map" link.
  mapsQuery?: string;
};

export type GuideSection = {
  heading: string;
  // Shown under the heading, e.g. "Underrated" or a transit note.
  kicker?: string;
  intro?: string;
  image?: GuideImage;
  items?: GuideItem[];
  costs?: { label: string; amount: string }[];
};

export type GuideCostRow = {
  label: string;
  amount: string;
  usd?: string;
  // Groups rows under a stop name in multi-stop trips.
  region?: string;
};

export type Guide = {
  slug: string;
  title: string;
  // <title> and meta description for search (~60 / ~155 chars).
  seoTitle: string;
  seoDescription: string;
  // One line under the title on the card and page.
  tagline: string;
  place: string;
  tags: string[];
  // ISO date the trip / guide is from; newest guides list first.
  date: string;
  // Card image: public/guides/<slug>/cover.jpg (portrait, ~3:4).
  cover: GuideImage;
  // How scripts/guides/render-cover.mjs draws cover.jpg (photo + title).
  // Leave out when cover.jpg is made by hand (e.g. the older PDF covers).
  coverDesign?: {
    photo: string;
    kicker: string;
    place: string;
    sub?: string;
    credit?: string;
  };
  heroImage?: GuideImage;
  // One number for the card, e.g. "~$720–800 for 7 nights".
  costHeadline?: string;
  video?: { id: string; title: string };
  relatedVideos?: { id: string; label: string }[];
  intro: string[];
  sections: GuideSection[];
  costBreakdown?: {
    heading?: string;
    basis?: string;
    rows: GuideCostRow[];
    total?: { amount: string; usd?: string };
    note?: string;
  };
  tips?: string[];
  closing?: string;
  // Only for guides sent as a beehiiv post.
  beehiiv?: {
    title: string;
    subtitle: string;
    emailSubject: string;
    previewText: string;
    replyPrompt: string;
    // File name -> hosted URL in the beehiiv Media library.
    hostedImages: Record<string, string>;
  };
};
