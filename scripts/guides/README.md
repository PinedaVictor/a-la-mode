# Travel guide → site page → beehiiv post

How a trip becomes a guide page on pinedavictor.com and a newsletter issue in
beehiiv ("Travel Guides That Scare Your Mom", free plan). Vic films, edits,
and supplies costs and recommendations; Claude does the rest. Vic always
clicks the final send.

**Order matters: the site page goes live first, then the email is sent.** The
email links to the page; sending first means the first readers hit a 404.

---

## 1. Gather the trip

From the trip folder (`~/Desktop/<City>/<Place>/TRAVEL_GUIDE/`):

- `notes.txt`: Vic's notes, prices, picks.
- `zzz/_opto/*/lf-metadata.md`: the YouTube description, which usually has every price.
- The final export in `zzz/`: grab photo frames from it with ffmpeg if there are no stills.
- The YouTube video ID (and any related POV videos).

Only use facts Vic gave. Don't invent recommendations, ratings or prices.

## 2. Write the guide JSON

Create `src/content/guides/<slug>.json`. The schema is `src/types/guide.ts`;
copy `villa-de-leyva-colombia.json` as a starting point. The key parts:

- `title`, `seoTitle` (≤ 60 chars), `seoDescription` (~155 chars), `tagline`, `place`, `tags`, `date`.
- `cover`, `coverDesign` (for a rendered cover), `heroImage`, `costHeadline`.
- `video`, `relatedVideos`, `intro`.
- `sections`, each with `items` that can carry a tag, rating, price, body, image and `mapsQuery`.
- `costBreakdown`, `tips`.
- `beehiiv`: post title, subtitle, `emailSubject`, `previewText`, `replyPrompt`, and `hostedImages` (filled in during step 5).

Photos go in `public/guides/<slug>/` as ~1200px JPEGs:

```sh
ffmpeg -i in.jpg -vf "scale='min(1400,iw)':-2" -q:v 4 public/guides/<slug>/name.jpg
```

## 3. Render the card cover

```sh
node scripts/guides/render-cover.mjs <slug>
```

This draws `public/guides/<slug>/cover.jpg` from `coverDesign` (photo, title,
red place name, logo). Open the JPEG and check it.

## 4. Check locally, then deploy the site

```sh
npm run build            # type check + build + prerender + sitemap; must pass
npx vite preview         # http://localhost:4173/travel-guides/<slug>
```

Look at the index card and the page on desktop and mobile. Then, with Vic's OK:

```sh
git checkout -b guide/<slug>   # commit, merge to main
npm run deploy                 # build + firebase deploy --only hosting
```

Confirm https://pinedavictor.com/travel-guides/<slug> returns 200.

## 5. Upload the post images to beehiiv

beehiiv's free plan has no post API, so this is done in Chrome while Vic is logged in.

1. Open **Newsletter → Media library**. It has a hidden `input[type=file]`; upload
   the photos used in the post (hero plus section images) with the file-upload tool,
   from copies in the scratchpad.
2. Copy each hosted URL (`https://media.beehiiv.com/uploads/asset/file/<uuid>/<name>`)
   into the guide JSON's `beehiiv.hostedImages` (`"hero.jpg": "<url>"`).

## 6. Build the post HTML

```sh
node scripts/guides/build-beehiiv.mjs <slug>
```

This writes `out/guides/<slug>/` (gitignored):

- `beehiiv.html`: the body as plain semantic HTML.
- `meta.json`: title, subtitle, subject, preview text, page URL.
- `preview.html`: an email-width preview; open it and read it through.

It warns about any image that isn't hosted yet. The post ends with a
"read the full <place> guide" link to the site page.

**Length that works** (Vic, 2026-12-17): enough key information to be useful,
short enough that people click through to the video and the page.

## 7. Create the draft in beehiiv

1. **Posts → Template library → New → Blank draft post.** Don't use
   "Start writing" or "Template post": they open the template editor and leave
   a stray template behind.
2. Type the title and subtitle into the post header.
3. Paste the body. In the page console, dispatch a synthetic paste of
   `beehiiv.html` into the editor:

   ```js
   const el = document.querySelector('.ProseMirror[contenteditable="true"]');
   el.focus();
   const dt = new DataTransfer();
   dt.setData('text/html', html);   // contents of beehiiv.html
   el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true }));
   ```

   Headings, lists, tables and links survive. Images may need inserting as
   TipTap nodes, which require a `figcaption` child:

   ```js
   el.editor.chain().insertContentAt(pos, {
     type: 'imageBlock',
     attrs: { src, alt, url: linkUrl, isUploaded: true },
     content: [{ type: 'figcaption' }]
   }).run();
   ```

   Put activity images *below* their h3 heading.
   The paste keeps images but drops their `alt` text and the hero's link
   (`url`); set both afterwards with `setNodeMarkup` on each `imageBlock`.
4. Reload the draft and check that every image loads and the links are right.

## 8. Walk the publish steps (Compose → Audience → Email → Web → Review)

- **Audience:** Email and web, All subscribers. Note the recipient count.
- **Email:** subject and preview text from `meta.json`; sender "Victor Pineda".
  Automatic UTM tagging is on (medium `newsletter`, campaign = post slug), so
  clicks to the guide page show up by name in Google Analytics.
- **Web:**
  - Check the post URL slug: beehiiv turns accented letters into dashes
    ("Bahía" → `bah-a`), so retype it ASCII (`4-days-in-bahia-solano-colombia`).
  - Set the **post thumbnail**: Upload → *Upload from URL* → the hosted hero URL.
    In "Use from library", clicking an image only previews it, and the checkbox
    is for library management (Delete/Move). Don't use either.
  - SEO fields default to the title and subtitle.
- **Review:** stop here. Tell Vic exactly what will go out: where it publishes,
  how many recipients, title, subject, preview text, and the main link.
  **Vic sends it** (or explicitly asks Claude to click Schedule → send now).
  A sent email can't be unsent.

## 9. After sending

- Link the guide page in the YouTube description and pinned comment, with UTMs.
- Add the guide to the announcements if it's worth a homepage mention.

---

### Reference

| What | Where |
| --- | --- |
| Guide data | `src/content/guides/<slug>.json` (type: `src/types/guide.ts`) |
| Guide photos | `public/guides/<slug>/` |
| Page component | `src/pages/GuidePage.tsx`; route `src/routes/travel-guides_.$slug.lazy.tsx` |
| Index cards | `src/pages/TravelGuides.tsx`, `src/components/atomic/molecules/GuideCard.tsx` |
| Signup on site | `GuideSignup.tsx` → `NewsletterEmbed.tsx` (beehiiv form `2eefd0f5-…`, "BUILD & ROAM"; title/subtitle off) |
| SEO / prerender | `src/configs/seo.ts` (`guideSeo`), `scripts/prerender.mjs` |
| Post builder | `scripts/guides/build-beehiiv.mjs` |
| Cover renderer | `scripts/guides/render-cover.mjs` |
