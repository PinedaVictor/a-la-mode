import { type FC } from "react";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getApp } from "firebase/app";
import { ExternalLink } from "../atomic/atoms";
import { YOUTUBE_SUBSCRIBE_URL } from "../../configs/youtube";

const track = (contentType: string) =>
  logEvent(getAnalytics(getApp()), "select_content", {
    content_type: contentType
  });

// Last ask before the footer: back up to the newsletter form, or over to
// YouTube. Black band with the three Bauhaus primaries as a key on the left.
export const ClosingBand: FC = () => (
  <section className="mt-24 w-screen bg-offBlack px-6 py-14 md:px-12">
    <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-5">
        <div aria-hidden="true" className="flex shrink-0 items-end gap-2">
          <span className="h-8 w-8 rounded-full bg-red" />
          <span className="h-8 w-8 bg-blue" />
          <span className="h-0 w-0 border-x-[18px] border-b-[32px] border-x-transparent border-b-yellow" />
        </div>
        <p className="font-BR text-4xl lowercase leading-none text-offWhite md:text-5xl">
          go somewhere. i'll show you how.
        </p>
      </div>
      <div className="flex flex-wrap gap-4">
        <a
          href="#newsletter"
          onClick={() => track("closing-band-newsletter")}
          className="inline-block bg-yellow px-6 py-3 font-BR text-2xl lowercase text-offBlack transition hover:-translate-y-1"
        >
          get the newsletter ↑
        </a>
        <ExternalLink
          link={YOUTUBE_SUBSCRIBE_URL}
          onClick={() => track("closing-band-youtube")}
        >
          <span className="inline-block bg-red px-6 py-3 font-BR text-2xl lowercase text-offWhite transition hover:-translate-y-1">
            subscribe on youtube →
          </span>
        </ExternalLink>
      </div>
    </div>
  </section>
);
