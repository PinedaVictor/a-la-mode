import React from "react";
import { SplitImageCarousel } from "../components/elements/pixels/SplitImageCarousel";
import { HeroIntro } from "../components/hero/HeroIntro";
import { ExternalLink } from "../components/atomic/atoms";
import { PageWrapper } from "../components/atomic/templates/PageWrapper";
import {
  ImageGrid,
  FullScreenPreview,
  ImageProvider
} from "../components/elements";
import { NFTLAB } from "../components/office";
import {
  NewsletterPromo,
  WatchReadSplit,
  RisoHeading,
  SignOff
} from "../components/bauhaus";
import { YOUTUBE_URL } from "../configs/youtube";

export const Home: React.FC = () => {
  return (
    <ImageProvider>
      <FullScreenPreview />
      <PageWrapper>
        <div className="flex flex-col lg:flex-row w-full">
          <div className="relative w-full lg:w-1/2">
            <div className="aspect-[1080/1350] lg:aspect-[9/10] relative z-20 w-full pt-0 pb-16 px-16 lg:pt-0 lg:pb-8 lg:pl-16 lg:pr-8">
              <SplitImageCarousel />
            </div>
            <HeroIntro />
          </div>
          <div className="w-full lg:w-1/2">
            <NewsletterPromo />
          </div>
        </div>

        <WatchReadSplit />

        <div className="flex flex-wrap items-end gap-x-8 gap-y-3 px-5 pb-8 md:px-10">
          <RisoHeading text="side b" />
          <p className="max-w-sm pb-2 font-SFR text-lg lowercase text-offWhite/80">
            {"building software, traveling, art, and woodworking. documenting all of it on "}
            <span className="font-bold text-red underline">
              <ExternalLink link={YOUTUBE_URL}>youtube.</ExternalLink>
            </span>
          </p>
        </div>
        <ImageGrid />

        <div className="px-5 pt-24 md:px-10">
          <h2 className="font-BR text-7xl lowercase leading-[0.8] text-offWhite md:text-9xl">
            art<span className="text-yellow">.</span>
          </h2>
        </div>
        <NFTLAB />

        <SignOff />
      </PageWrapper>
    </ImageProvider>
  );
};
