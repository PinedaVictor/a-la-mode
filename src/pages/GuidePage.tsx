import { type FC, Fragment, useState } from "react";
import { Link } from "@tanstack/react-router";
import { PageWrapper } from "../components/atomic/templates/PageWrapper";
import { GuideSignup } from "../components/atomic/molecules/GuideSignup";
import { ExternalLink } from "../components/atomic/atoms";
import { findGuide, guideImageUrl } from "../configs/guides";
import {
  type Guide,
  type GuideCostRow,
  type GuideImage,
  type GuideItem,
  type GuideSection
} from "../types/guide";
import { NotFound } from "./NotFound";

const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const Photo: FC<{ guide: Guide; image: GuideImage; eager?: boolean }> = ({
  guide,
  image,
  eager
}) => (
  <img
    src={guideImageUrl(guide, image.src)}
    alt={image.alt}
    loading={eager ? "eager" : "lazy"}
    className="my-4 max-h-[36rem] w-full rounded-md object-cover"
  />
);

const Item: FC<{ guide: Guide; item: GuideItem }> = ({ guide, item }) => (
  <div className="border-t border-offWhite/15 py-6 first:border-t-0">
    {item.tag && (
      <p className="font-SFR text-xs uppercase tracking-widest text-orange">{item.tag}</p>
    )}
    <h3 className="font-BN text-3xl leading-tight text-offWhite">{item.name}</h3>
    {(item.rating !== undefined || item.price) && (
      <p className="font-SFR text-sm font-bold text-offWhite">
        {item.rating !== undefined && (
          <span className="mr-2 rounded bg-orange px-2 py-0.5 text-offWhite">
            {item.rating}/10
          </span>
        )}
        {item.price}
      </p>
    )}
    {item.image && <Photo guide={guide} image={item.image} />}
    <p className="mt-2 font-SFR leading-relaxed">{item.body}</p>
    {item.bullets && (
      <ul className="mt-2 list-disc pl-5 font-SFR">
        {item.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    )}
    {item.mapsQuery && (
      <p className="mt-2 font-SFR text-sm">
        <ExternalLink link={mapsUrl(item.mapsQuery)}>
          <span className="text-orange underline">Open in Google Maps</span>
        </ExternalLink>
      </p>
    )}
  </div>
);

const Section: FC<{ guide: Guide; section: GuideSection }> = ({ guide, section }) => (
  <section className="pt-10">
    <h2 className="font-BN text-5xl leading-none text-offWhite">{section.heading}</h2>
    {section.kicker && (
      <p className="mt-1 font-SFR text-sm uppercase tracking-widest text-orange">
        {section.kicker}
      </p>
    )}
    {section.intro && <p className="mt-3 font-SFR leading-relaxed">{section.intro}</p>}
    {section.costs && (
      <ul className="mt-3 font-SFR">
        {section.costs.map((c) => (
          <li key={c.label} className="flex justify-between gap-4 border-b border-offWhite/15 py-1">
            <span>{c.label}</span>
            <span className="font-bold">{c.amount}</span>
          </li>
        ))}
      </ul>
    )}
    {section.image && <Photo guide={guide} image={section.image} />}
    {section.items?.map((item) => <Item key={item.name} guide={guide} item={item} />)}
  </section>
);

// Thumbnail until clicked: the page loads fast and the prerendered HTML shows
// the frame, instead of an empty box while YouTube's player boots.
const Video: FC<{ id: string; title: string }> = ({ id, title }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mt-6 aspect-video overflow-hidden rounded-md bg-offBlack">
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group h-full w-full"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-red text-offWhite shadow-lg transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
};

const CostTable: FC<{ cost: NonNullable<Guide["costBreakdown"]> }> = ({ cost }) => {
  const hasUsd = cost.rows.some((r) => r.usd);
  // Rows are grouped under a stop name when the trip has several stops.
  const groups: { region?: string; rows: GuideCostRow[] }[] = [];
  for (const row of cost.rows) {
    const last = groups[groups.length - 1];
    if (last && last.region === row.region) last.rows.push(row);
    else groups.push({ region: row.region, rows: [row] });
  }
  return (
    <section className="pt-10" id="costs">
      <h2 className="font-BN text-5xl leading-none text-offWhite">
        {cost.heading ?? "What it cost"}
      </h2>
      {cost.basis && <p className="mt-2 font-SFR text-sm text-offWhite/70">{cost.basis}</p>}
      <table className="mt-4 w-full font-SFR text-sm sm:text-base">
        <tbody>
          {groups.map((g, i) => (
            <Fragment key={`${g.region ?? ""}${i}`}>
              {g.region && (
                <tr>
                  <th
                    colSpan={hasUsd ? 3 : 2}
                    className="pb-1 pt-4 text-left font-BN text-2xl font-normal text-orange"
                  >
                    {g.region}
                  </th>
                </tr>
              )}
              {g.rows.map((r) => (
                <tr key={r.label} className="border-b border-offWhite/15">
                  <td className="py-2 pr-3">{r.label}</td>
                  <td className="py-2 text-right font-bold">{r.amount}</td>
                  {hasUsd && <td className="py-2 pl-3 text-right text-offWhite/70">{r.usd}</td>}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
        {cost.total && (
          <tfoot>
            <tr className="text-lg">
              <td className="pt-3 font-BN text-2xl">Total</td>
              <td className="pt-3 text-right font-bold">{cost.total.amount}</td>
              {hasUsd && <td className="pt-3 pl-3 text-right font-bold">{cost.total.usd}</td>}
            </tr>
          </tfoot>
        )}
      </table>
      {cost.note && (
        <p className="mt-4 rounded-md bg-offWhite/5 p-4 font-SFR leading-relaxed ring-1 ring-offWhite/15">
          {cost.note}
        </p>
      )}
    </section>
  );
};

const GuideArticle: FC<{ guide: Guide }> = ({ guide }) => {
  // The signup sits after the second section: far enough in that the
  // reader has gotten value, early enough that most readers reach it.
  const splitAt = Math.min(2, guide.sections.length);
  return (
    <PageWrapper>
      <article className="mx-auto max-w-3xl px-5 pb-10 pt-24 text-offWhite sm:pt-10">
        <p className="font-SFR text-sm">
          <Link to="/travel-guides" className="text-orange underline">
            ← All travel guides
          </Link>
        </p>
        <p className="mt-6 font-SFR text-xs uppercase tracking-widest text-orange">
          {guide.place}
        </p>
        <h1 className="font-BN text-6xl leading-none sm:text-7xl">{guide.title}</h1>
        <p className="mt-3 font-SFR text-lg">{guide.tagline}</p>
        {guide.costHeadline && (
          <p className="mt-3 font-SFR text-sm">
            <a href="#costs" className="font-bold underline">
              {guide.costHeadline}
            </a>
          </p>
        )}

        {guide.video ? (
          <Video id={guide.video.id} title={guide.video.title} />
        ) : (
          guide.heroImage && <Photo guide={guide} image={guide.heroImage} eager />
        )}

        <div className="mt-6 space-y-4 font-SFR text-lg leading-relaxed">
          {guide.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {guide.sections.slice(0, splitAt).map((s) => (
          <Section key={s.heading} guide={guide} section={s} />
        ))}
        <GuideSignup />
        {guide.sections.slice(splitAt).map((s) => (
          <Section key={s.heading} guide={guide} section={s} />
        ))}

        {guide.costBreakdown && <CostTable cost={guide.costBreakdown} />}

        {guide.tips && guide.tips.length > 0 && (
          <section className="pt-10">
            <h2 className="font-BN text-5xl leading-none">Tips</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 font-SFR leading-relaxed">
              {guide.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        {guide.relatedVideos && guide.relatedVideos.length > 0 && (
          <section className="pt-10">
            <h2 className="font-BN text-5xl leading-none">Watch more</h2>
            <ul className="mt-3 space-y-2 font-SFR">
              {guide.relatedVideos.map((v) => (
                <li key={v.id}>
                  <ExternalLink link={`https://www.youtube.com/watch?v=${v.id}`}>
                    <span className="text-orange underline">{v.label}</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.closing && <p className="mt-10 font-SFR text-lg">{guide.closing}</p>}

        <GuideSignup
          heading="Know someone going here?"
          body="Send them this page. And if you want the next guide first, drop your email."
        />

        <p className="text-center font-SFR">
          <Link to="/travel-guides" className="text-orange underline">
            See all travel guides
          </Link>
          {" · "}
          <ExternalLink link="https://buymeacoffee.com/victorpineda">
            <span className="underline">Buy me a coffee ☕</span>
          </ExternalLink>
        </p>
      </article>
    </PageWrapper>
  );
};

export const GuidePage: FC<{ slug: string }> = ({ slug }) => {
  const guide = findGuide(slug);
  return guide ? <GuideArticle guide={guide} /> : <NotFound />;
};
