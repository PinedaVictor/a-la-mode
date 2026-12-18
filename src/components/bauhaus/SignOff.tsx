import { type FC } from "react";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getApp } from "firebase/app";
import { ExternalLink } from "../atomic/atoms";
import { YOUTUBE_SUBSCRIBE_URL } from "../../configs/youtube";
import { Stamp } from "./Stamp";

const track = (contentType: string) =>
  logEvent(getAnalytics(getApp()), "select_content", {
    content_type: contentType
  });

// Last ask before the footer, signed like a letter, with two stamps to
// press: back up to the newsletter, or over to YouTube.
export const SignOff: FC = () => (
  <section className="mx-auto mt-28 flex w-full max-w-6xl flex-col gap-10 px-6 pb-10 md:flex-row md:items-center md:justify-between md:px-10">
    <div>
      <p className="font-SFR text-xl lowercase text-offBlack">
        go somewhere. i'll show you how.
      </p>
      <p className="mt-2 font-BR text-7xl leading-none text-offBlack md:text-8xl">
        — v.
      </p>
    </div>
    <div className="flex items-end gap-8">
      <a
        href="#newsletter"
        onClick={() => track("closing-band-newsletter")}
        className="group text-center"
      >
        <Stamp className="h-32 w-28 -rotate-3 transition group-hover:rotate-0">
          <span className="flex h-full w-full items-center justify-center bg-yellow">
            <span className="h-12 w-12 bg-blue" />
          </span>
        </Stamp>
        <span className="mt-3 block font-BR text-xl lowercase text-offBlack">
          newsletter ↑
        </span>
      </a>
      <ExternalLink
        link={YOUTUBE_SUBSCRIBE_URL}
        onClick={() => track("closing-band-youtube")}
      >
        <span className="group block text-center">
          <Stamp className="h-32 w-28 rotate-3 transition group-hover:rotate-0">
            <span className="flex h-full w-full items-center justify-center bg-red">
              <span className="ml-2 h-0 w-0 border-y-[24px] border-l-[38px] border-y-transparent border-l-offWhite" />
            </span>
          </Stamp>
          <span className="mt-3 block font-BR text-xl lowercase text-offBlack">
            youtube →
          </span>
        </span>
      </ExternalLink>
    </div>
  </section>
);
