import { type FC, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getApp } from "firebase/app";
import { ExternalLink } from "../atomic/atoms";
import { guideImageUrl } from "../../configs/guides";
import {
  YOUTUBE_HANDLE,
  YOUTUBE_SUBSCRIBE_URL,
  featuredGuide
} from "../../configs/youtube";
import { SectionLabel } from "./SectionLabel";
import { useInView } from "./useInView";

const track = (contentType: string) =>
  logEvent(getAnalytics(getApp()), "select_content", {
    content_type: contentType
  });

// Thumbnail first, the real player only after a click: YouTube's iframe is
// ~1 MB of script, so it shouldn't load for people who never press play.
const VideoPoster: FC<{ id: string; title: string }> = ({ id, title }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden border-[6px] border-offBlack bg-offBlack">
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
          onClick={() => {
            setPlaying(true);
            track("home-featured-video-play");
          }}
          className="group h-full w-full"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          {/* Bauhaus play button: a yellow triangle on a black circle. */}
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-offBlack transition group-hover:scale-110">
            <span
              aria-hidden="true"
              className="ml-2 h-0 w-0 border-y-[16px] border-l-[26px] border-y-transparent border-l-yellow"
            />
          </span>
        </button>
      )}
    </div>
  );
};

// Below the hero: the newest video on the left (red) and the free guide for
// the same trip on the right (blue). Watch it, then read it.
export const WatchReadSplit: FC = () => {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  const guide = featuredGuide;
  if (!guide?.video) return null;

  const settle = (hidden: string) =>
    `motion-safe:transition-all motion-safe:duration-1000 motion-safe:ease-out ${
      inView ? "" : hidden
    }`;

  return (
    <section
      ref={ref}
      aria-label="Latest video and travel guide"
      className="mt-16 grid w-screen grid-cols-1 border-y-[6px] border-offBlack lg:grid-cols-2"
    >
      {/* ── watch it ─────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-red px-6 pt-12 pb-14 md:px-12 lg:border-r-[6px] lg:border-offBlack">
        <div
          aria-hidden="true"
          className={`absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-offBlack ${settle(
            "motion-safe:scale-0"
          )}`}
        />
        <div
          aria-hidden="true"
          className={`absolute top-0 right-16 hidden h-full w-4 bg-yellow lg:block ${settle(
            "motion-safe:-translate-y-full"
          )}`}
        />
        <div className="relative">
          <SectionLabel number="02" label="youtube" className="text-offWhite" />
          <h2 className="mt-5 font-BR text-7xl lowercase leading-[0.85] text-offWhite md:text-8xl">
            watch it.
          </h2>
          <p className="mt-3 max-w-md font-SFR text-lg lowercase text-offWhite">
            the whole trip on video: the route, the rides, the food, the price
            of everything.
          </p>
          <div className="mt-8 max-w-xl">
            <VideoPoster id={guide.video.id} title={guide.video.title} />
            <p className="mt-3 font-SFM text-base text-offWhite">
              {guide.video.title}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ExternalLink
              link={YOUTUBE_SUBSCRIBE_URL}
              onClick={() => track("home-youtube-subscribe")}
            >
              <span className="inline-block bg-offBlack px-6 py-3 font-BR text-2xl lowercase text-yellow transition hover:-translate-y-1">
                subscribe {YOUTUBE_HANDLE} →
              </span>
            </ExternalLink>
          </div>
        </div>
      </div>

      {/* ── read it ──────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-blue px-6 pt-12 pb-14 md:px-12">
        <div
          aria-hidden="true"
          className={`absolute -right-16 -bottom-16 h-48 w-48 rotate-45 bg-yellow ${settle(
            "motion-safe:rotate-0 motion-safe:opacity-0"
          )}`}
        />
        <div className="relative">
          <SectionLabel number="03" label="travel guide" className="text-offWhite" />
          <h2 className="mt-5 font-BR text-7xl lowercase leading-[0.85] text-offWhite md:text-8xl">
            read it.
          </h2>
          <p className="mt-3 max-w-md font-SFR text-lg lowercase text-offWhite">
            every video gets a free written guide. no sign up, no paywall.
          </p>

          <Link
            to="/travel-guides/$slug"
            params={{ slug: guide.slug }}
            onClick={() => track("home-featured-guide")}
            className="group mt-8 flex flex-col gap-6 sm:flex-row sm:items-end"
          >
            <div className="relative w-48 shrink-0 sm:w-56">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 bg-offBlack"
              />
              <img
                src={guideImageUrl(guide, guide.cover.src)}
                alt={guide.cover.alt}
                loading="lazy"
                decoding="async"
                className="relative aspect-[3/4] w-full border-4 border-offBlack object-cover transition group-hover:-translate-x-1 group-hover:-translate-y-1"
              />
            </div>
            <div className="text-offWhite">
              <p className="font-SFM text-sm lowercase tracking-[0.25em] text-yellow">
                {guide.place}
              </p>
              <p className="mt-2 font-BR text-4xl lowercase leading-none">
                {guide.title}
              </p>
              <p className="mt-3 font-SFR text-base lowercase">{guide.tagline}</p>
              {guide.costHeadline && (
                <p className="mt-4 inline-block bg-offWhite px-3 py-1 font-SFM text-sm text-offBlack">
                  {guide.costHeadline}
                </p>
              )}
              <p className="mt-5 font-BR text-2xl lowercase"><span className="border-b-4 border-yellow pb-1">
                read the free guide →</span>
              </p>
            </div>
          </Link>

          <Link
            to="/travel-guides"
            onClick={() => track("home-all-guides")}
            className="mt-10 inline-block font-SFM text-sm lowercase tracking-[0.25em] text-offWhite underline underline-offset-4"
          >
            all travel guides
          </Link>
        </div>
      </div>
    </section>
  );
};
