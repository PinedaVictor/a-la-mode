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
import { type Guide } from "../../types/guide";
import { HandArrow } from "./HandArrow";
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
    <div className="relative aspect-video w-full overflow-hidden bg-satBlack">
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
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red/90 transition group-hover:scale-110">
            <span
              aria-hidden="true"
              className="ml-2 h-0 w-0 border-y-[15px] border-l-[24px] border-y-transparent border-l-offWhite"
            />
          </span>
        </button>
      )}
    </div>
  );
};

// The eye at the centre of Bayer's field-of-vision diagram.
const Eye: FC = () => (
  <svg viewBox="0 0 120 70" aria-hidden="true" className="w-28">
    <path
      d="M4 35 Q 60 -12 116 35 Q 60 82 4 35 Z"
      fill="#f2ede3"
      stroke="#1b1b1b"
      strokeWidth="3"
    />
    <circle cx="60" cy="35" r="19" fill="#004fee" />
    <circle cx="60" cy="35" r="8" fill="#1b1b1b" />
    <circle cx="66" cy="29" r="3.5" fill="#f2ede3" />
  </svg>
);

const Screen: FC<{ guide: Guide; video: NonNullable<Guide["video"]> }> = ({
  video
}) => (
  <div className="relative bg-satBlack p-4 pb-6 text-offWhite ring-1 ring-offWhite/15 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.8)] sm:p-6">
    <div className="flex items-center justify-between">
      <p className="flex items-center gap-2 font-SFM text-xs lowercase tracking-[0.25em]">
        <span className="h-2.5 w-2.5 rounded-full bg-red motion-safe:animate-pulse" />
        now showing
      </p>
      <p className="font-SFM text-xs lowercase tracking-[0.25em] text-offWhite/60">
        youtube
      </p>
    </div>
    <div className="mt-4">
      <VideoPoster id={video.id} title={video.title} />
    </div>
    <p className="mt-4 font-SFR text-base">{video.title}</p>
    <div className="mt-6 flex items-center gap-4">
      <ExternalLink
        link={YOUTUBE_SUBSCRIBE_URL}
        onClick={() => track("home-youtube-subscribe")}
      >
        <span className="inline-block -rotate-2 bg-red px-5 py-2 font-BR text-xl lowercase text-offWhite shadow-[0_8px_20px_-6px_rgba(0,0,0,0.6)] transition hover:rotate-0 sm:text-2xl">
          subscribe {YOUTUBE_HANDLE}
        </span>
      </ExternalLink>
      <HandArrow className="hidden h-8 w-14 -scale-x-100 text-yellow sm:block" />
      <p className="hidden font-SFR text-sm lowercase text-offWhite/70 sm:block">
        new trips, uncut
      </p>
    </div>
  </div>
);

// The guide as a ticket: main part on the left, a tear-off stub on the
// right with the "fare" (the trip's cost headline).
const Ticket: FC<{ guide: Guide }> = ({ guide }) => (
  <Link
    to="/travel-guides/$slug"
    params={{ slug: guide.slug }}
    onClick={() => track("home-featured-guide")}
    className="group relative block shadow-[0_30px_50px_-20px_rgba(0,0,0,0.8)]"
  >
    <div className="paper flex">
      <div className="flex flex-1 gap-4 p-4 sm:gap-6 sm:p-6">
        <img
          src={guideImageUrl(guide, guide.cover.src)}
          alt={guide.cover.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[3/4] w-28 shrink-0 self-start -rotate-2 object-cover shadow-md transition group-hover:rotate-0 sm:w-40"
        />
        <div className="min-w-0 text-offBlack">
          <p className="font-SFM text-xs lowercase tracking-[0.25em] text-red">
            admit one · free guide
          </p>
          <p className="mt-2 font-BR text-3xl lowercase leading-none sm:text-4xl">
            {guide.title}
          </p>
          <p className="mt-3 font-SFR text-sm lowercase sm:text-base">
            {guide.tagline}
          </p>
          <p className="mt-4 font-BR text-xl lowercase">
            <span className="border-b-[3px] border-blue pb-0.5">
              read the guide →
            </span>
          </p>
        </div>
      </div>
      {/* tear-off stub, with notches punched where the perforation is */}
      <div className="relative hidden w-36 shrink-0 flex-col justify-between border-l-2 border-dashed border-offBlack/40 p-4 sm:flex">
        <span className="absolute -left-[9px] -top-2 h-4 w-4 rounded-full bg-offBlack" />
        <span className="absolute -left-[9px] -bottom-2 h-4 w-4 rounded-full bg-offBlack" />
        <p className="font-SFM text-xs lowercase tracking-[0.25em] text-offBlack/60">
          fare
        </p>
        <p className="font-SFR text-sm lowercase text-offBlack">
          {guide.costHeadline ?? "see inside"}
        </p>
        <p className="font-SFM text-xs lowercase tracking-[0.2em] text-offBlack/60">
          {guide.place}
        </p>
      </div>
    </div>
  </Link>
);

// Below the hero: the newest trip shown two ways, as two panels angled
// toward an eye in the middle, after Herbert Bayer's 1930 "field of
// vision" exhibition diagram. Flat and stacked on smaller screens.
export const WatchReadSplit: FC = () => {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const guide = featuredGuide;
  if (!guide?.video) return null;

  const swing = (settled: string, start: string) =>
    `motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out ${
      inView ? settled : start
    }`;

  return (
    <section
      aria-label="Latest video and travel guide"
      className="relative mt-20 w-screen overflow-hidden px-5 pt-6 pb-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
          <h2 className="font-BR text-6xl lowercase leading-[0.8] text-offWhite md:text-8xl">
            watch it<span className="text-red">.</span> read it
            <span className="text-blue">.</span>
          </h2>
          <p className="max-w-xs pb-2 font-SFR text-lg lowercase text-offWhite/80">
            every trip gets a video and a free written guide. same trip, two
            ways in.
          </p>
        </div>

        <div
          ref={ref}
          className="relative mt-14 grid items-center gap-12 lg:grid-cols-[1fr_8rem_1fr] lg:gap-0 lg:[perspective:1600px]"
        >
          {/* sight lines from the eye out to the panel corners */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full text-offWhite/30 lg:block"
          >
            {[
              [2, 2],
              [2, 98],
              [98, 2],
              [98, 98]
            ].map(([x, y]) => (
              <line
                key={`${x}-${y}`}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="5 6"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          <div
            className={`relative z-10 origin-right lg:hover:[transform:rotateY(0deg)] ${swing(
              "lg:[transform:rotateY(16deg)]",
              "lg:[transform:rotateY(55deg)]"
            )}`}
          >
            <Screen guide={guide} video={guide.video} />
          </div>

          <div className="relative z-10 hidden justify-center lg:flex">
            <Eye />
          </div>

          <div
            className={`relative z-10 origin-left lg:hover:[transform:rotateY(0deg)] ${swing(
              "lg:[transform:rotateY(-16deg)]",
              "lg:[transform:rotateY(-55deg)]"
            )}`}
          >
            <Ticket guide={guide} />
            <Link
              to="/travel-guides"
              onClick={() => track("home-all-guides")}
              className="mt-6 inline-flex items-center gap-2 font-SFM text-sm lowercase tracking-[0.2em] text-offWhite underline underline-offset-4"
            >
              all travel guides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
