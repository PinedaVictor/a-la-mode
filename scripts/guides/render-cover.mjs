#!/usr/bin/env node
// Draws public/guides/<slug>/cover.jpg (the guide's card image) from the
// guide's coverDesign: a full-bleed photo with the title in Bebas Neue, red
// place name, and the "Victor Pineda" three-squares mark, the same look as
// the hand-made covers of the earlier guides.
//
// Usage: node scripts/guides/render-cover.mjs <slug>
import { readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer");

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: render-cover.mjs <slug>");
  process.exit(1);
}
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const guide = JSON.parse(
  await readFile(path.join(root, "src/content/guides", `${slug}.json`), "utf8")
);
const d = guide.coverDesign;
if (!d) {
  console.error(`${slug} has no coverDesign; its cover.jpg is made by hand.`);
  process.exit(1);
}
const dir = path.join(root, "public/guides", slug);
const url = (p) => pathToFileURL(p).href;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const W = 850;
const H = 1100;

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Bebas;src:url('${url(path.join(root, "src/assets/fonts/BebasNeue-Regular.woff2"))}')}
body{margin:0}
.c{position:relative;width:${W}px;height:${H}px;background:url('${url(path.join(dir, d.photo))}') center/cover;font-family:Bebas,Impact,sans-serif;color:#fff;overflow:hidden}
.s{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 40%,rgba(0,0,0,0) 72%,rgba(0,0,0,.5) 100%)}
.t{position:absolute;top:52px;left:56px;right:56px;line-height:.9}
.k{font-size:60px}
.p{font-size:118px;color:#d4262c;letter-spacing:2px}
.p.acc{margin-top:20px}
.u{font-size:28px;letter-spacing:3px;margin-top:10px}
.b{position:absolute;right:56px;bottom:52px;text-align:right;font-size:36px}
.b svg{width:120px;fill:#fff;display:block;margin:0 0 8px auto}
.cr{position:absolute;left:56px;bottom:56px;font:italic 15px Georgia,serif;opacity:.9}
</style></head><body><div class="c"><div class="s"></div>
<div class="t"><div class="k">${esc(d.kicker)}</div><div class="p${/[^\x00-\x7f]/.test(d.place) ? " acc" : ""}">${esc(d.place)}</div>${d.sub ? `<div class="u">${esc(d.sub)}</div>` : ""}</div>
<div class="b"><svg viewBox="0 0 370.84 105.96"><rect width="106.7" height="105.96"/><rect x="133.28" width="106.7" height="105.96"/><path d="M403,35.47v80.37H321.84V35.47H403m12.79-12.79H309.05v106h106.7V22.68Z" transform="translate(-44.91 -22.68)"/></svg>VICTOR PINEDA</div>
${d.credit ? `<div class="cr">${esc(d.credit)}</div>` : ""}
</div></body></html>`;

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: W, height: H });
// Loaded from a file:// page so the file:// photo and font are allowed.
const htmlFile = path.join(tmpdir(), `cover-${slug}.html`);
await writeFile(htmlFile, html);
await page.goto(pathToFileURL(htmlFile).href, { waitUntil: "networkidle0" });
await rm(htmlFile);
await page.evaluateHandle("document.fonts.ready");
const out = path.join(dir, "cover.jpg");
await page.screenshot({ path: out, type: "jpeg", quality: 80, clip: { x: 0, y: 0, width: W, height: H } });
await browser.close();
console.log(`Wrote ${path.relative(root, out)}`);
