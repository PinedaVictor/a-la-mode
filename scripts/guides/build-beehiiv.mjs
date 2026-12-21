#!/usr/bin/env node
// Builds the beehiiv post for a travel guide from src/content/guides/<slug>.json,
// the same file the site page /travel-guides/<slug> is built from.
//
// Usage: node scripts/guides/build-beehiiv.mjs <slug> [--local-images]
//   e.g. node scripts/guides/build-beehiiv.mjs villa-de-leyva-colombia
//
// Writes to out/guides/<slug>/ (gitignored):
//   beehiiv.html  - body content only, plain semantic HTML (h2, h3, p, ul, img,
//                   table) that survives a paste into beehiiv's editor. beehiiv
//                   applies its own email template, so no inline styling here.
//   meta.json     - title, subtitle, email subject, preview text, page URL
//   preview.html  - beehiiv.html wrapped in a rough email-width page to eyeball
//
// The email is the teaser and the site page is the full guide: the post links
// to https://pinedavictor.com/travel-guides/<slug>, where the signup lives.
//
// Images: the guide's beehiiv.hostedImages maps each file name to its copy in
// the beehiiv Media library. Hosted URLs are used when present; otherwise src
// points at public/guides/<slug>/<file>, which works in the preview but not
// after a paste into beehiiv. --local-images forces local paths.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SITE_URL = "https://pinedavictor.com";

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
const localOnly = args.includes("--local-images");
if (!slug) {
  console.error("Usage: build-beehiiv.mjs <slug> [--local-images]");
  process.exit(1);
}

const guide = JSON.parse(
  await readFile(path.join(root, "src/content/guides", `${slug}.json`), "utf8")
);
const bh = guide.beehiiv;
if (!bh) {
  console.error(`${slug} has no "beehiiv" block (title, subtitle, emailSubject, ...).`);
  process.exit(1);
}
const outDir = path.join(root, "out/guides", slug);
const imageDir = path.join(root, "public/guides", slug);
const pageUrl = `${SITE_URL}/travel-guides/${slug}`;
const hosted = localOnly ? {} : bh.hostedImages ?? {};
const missingHosted = new Set();
await mkdir(outDir, { recursive: true });

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const imgSrc = (src) => {
  if (hosted[src]) return hosted[src];
  missingHosted.add(src);
  return path.relative(outDir, path.join(imageDir, src));
};
const img = (image, link) => {
  const tag = `<img src="${esc(imgSrc(image.src))}" alt="${esc(image.alt)}">`;
  return link ? `<a href="${esc(link)}">${tag}</a>` : tag;
};
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;
const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const parts = [];
const p = (html) => parts.push(`<p>${html}</p>`);
const h2 = (text) => parts.push(`<h2>${esc(text)}</h2>`);
const ul = (items) => parts.push(`<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`);

// Hero + intro
const videoUrl = guide.video ? yt(guide.video.id) : null;
if (guide.heroImage) parts.push(img(guide.heroImage, videoUrl ?? pageUrl));
guide.intro.forEach((line) => p(esc(line)));
if (videoUrl) p(`<a href="${videoUrl}"><strong>▶ Watch the video guide on YouTube</strong></a>`);

// Sections
for (const section of guide.sections) {
  h2(section.heading);
  if (section.intro) p(esc(section.intro));
  if (section.costs)
    ul(section.costs.map((c) => `<strong>${esc(c.label)}:</strong> ${esc(c.amount)}`));
  for (const item of section.items ?? []) {
    // Rated or priced items get their own heading; short picks (food spots)
    // stay one paragraph each so the email doesn't get long.
    if (item.rating != null || item.price) {
      parts.push(`<h3>${esc(item.name)}</h3>`);
      if (item.image) parts.push(img(item.image));
      const rating = item.rating != null ? ` · <strong>${item.rating}/10</strong>` : "";
      p(`<strong>${esc(item.price ?? "")}</strong>${rating}`);
      p(esc(item.body));
    } else {
      if (item.image) parts.push(img(item.image));
      const tag = item.tag ? ` (${esc(item.tag)})` : "";
      const map = item.mapsQuery ? ` <a href="${maps(item.mapsQuery)}">Map</a>` : "";
      p(`<strong>${esc(item.name)}</strong>${tag}: ${esc(item.body)}${map}`);
    }
  }
}

// Cost breakdown
const cb = guide.costBreakdown;
if (cb) {
  h2(cb.heading ?? "What it cost");
  if (cb.basis) p(`<em>${esc(cb.basis)}</em>`);
  const hasUsd = cb.rows.some((r) => r.usd);
  const row = (cells, bold) =>
    `<tr>${cells
      .map((c) => `<td>${bold ? `<strong>${esc(c ?? "")}</strong>` : esc(c ?? "")}</td>`)
      .join("")}</tr>`;
  parts.push(
    "<table><tbody>" +
      cb.rows
        .map((r) =>
          row([r.region ? `${r.region}: ${r.label}` : r.label, r.amount, ...(hasUsd ? [r.usd] : [])])
        )
        .join("") +
      (cb.total ? row(["Total", cb.total.amount, ...(hasUsd ? [cb.total.usd] : [])], true) : "") +
      "</tbody></table>"
  );
  if (cb.note) p(esc(cb.note));
}

// Tips
if (guide.tips?.length) {
  h2("Quick tips");
  ul(guide.tips.map(esc));
}

if (guide.closing) p(esc(guide.closing));

// CTA
h2("Keep going");
const items = guide.sections.flatMap((s) => s.items ?? []);
const has = [
  "place",
  "price",
  items.some((i) => i.mapsQuery) && "map link",
  items.some((i) => i.rating != null) && "rating"
].filter(Boolean);
const list = has.length > 1 ? `${has.slice(0, -1).join(", ")} and ${has.at(-1)}` : has[0];
p(
  `Every ${list} from this trip is on one page: ` +
    `<a href="${pageUrl}"><strong>read the full ${esc(guide.place)} guide</strong></a>.`
);
if (guide.relatedVideos?.length)
  ul(guide.relatedVideos.map((v) => `<a href="${yt(v.id)}">${esc(v.label)}</a>`));
p(esc(bh.replyPrompt));
p("— Victor");

const body = parts.join("\n");
const meta = {
  title: bh.title,
  subtitle: bh.subtitle,
  emailSubject: bh.emailSubject,
  previewText: bh.previewText,
  pageUrl
};

await writeFile(path.join(outDir, "beehiiv.html"), body + "\n");
await writeFile(path.join(outDir, "meta.json"), JSON.stringify(meta, null, 2) + "\n");
await writeFile(
  path.join(outDir, "preview.html"),
  `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(meta.title)}</title>
<style>
body{background:#f3f4f6;font:17px/1.6 Georgia,serif;color:#222;margin:0}
main{max-width:640px;margin:24px auto;background:#fff;padding:32px}
h1,h2,h3{font-family:"Bebas Neue",Impact,sans-serif;letter-spacing:.5px}
h1{font-size:40px;margin:0}h2{font-size:30px;color:#d32f2f;margin-top:36px}h3{font-size:22px;margin-bottom:0}
img{width:100%;height:auto;border-radius:6px;margin:12px 0}a{color:#d32f2f}
table{width:100%;border-collapse:collapse;font-size:15px}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:left}
.meta{font:13px/1.4 -apple-system,sans-serif;color:#666;background:#fafafa;padding:10px;margin-bottom:20px}
</style></head><body><main>
<div class="meta"><b>Subject:</b> ${esc(meta.emailSubject)}<br><b>Preview:</b> ${esc(meta.previewText)}</div>
<h1>${esc(meta.title)}</h1><p><em>${esc(meta.subtitle)}</em></p>
${body}
</main></body></html>\n`
);

console.log(`Built ${path.relative(root, outDir)}/beehiiv.html, meta.json, preview.html`);
if (missingHosted.size > 0) {
  console.warn(
    `Not hosted yet (local paths, won't show in beehiiv): ${[...missingHosted].join(", ")}`
  );
}
