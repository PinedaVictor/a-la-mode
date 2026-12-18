import { type Guide } from "../types/guide";

// Every src/content/guides/*.json, newest first. Adding a guide is adding a
// JSON file (plus its photos in public/guides/<slug>/); routes, the index
// page, SEO tags and the sitemap pick it up from here.
const modules = import.meta.glob<Guide>("../content/guides/*.json", {
  eager: true,
  import: "default"
});

export const guides: Guide[] = Object.values(modules).sort((a, b) =>
  b.date.localeCompare(a.date)
);

export const findGuide = (slug: string) => guides.find((g) => g.slug === slug);

export const guideImageUrl = (guide: Guide, src: string) =>
  `/guides/${guide.slug}/${src}`;
