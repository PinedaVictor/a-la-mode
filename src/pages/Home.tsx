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
  SectionHeading,
  ClosingBand
} from "../components/bauhaus";
import { YOUTUBE_URL } from "../configs/youtube";

export const Home: React.FC = () => {
  return (
    <ImageProvider>
      <FullScreenPreview />
      <PageWrapper>
        <div className="flex flex-col lg:flex-row w-full">
          <div className="relative w-full lg:w-1/2">
            <div className="aspect-[1080/1350] lg:aspect-[9/10] lg:sticky lg:top-14 w-full pt-0 pb-16 px-16 lg:pt-0 lg:pb-8 lg:pl-16 lg:pr-8">
              <SplitImageCarousel />
            </div>
            <HeroIntro />
          </div>
          <div className="w-full lg:w-1/2">
            <NewsletterPromo />
          </div>
        </div>

        <WatchReadSplit />

        <SectionHeading number="04" title="side b" dot="blue">
          {"building software, traveling, art, and woodworking. documenting all of it on "}
          <span className="font-bold text-red underline">
            <ExternalLink link={YOUTUBE_URL}>youtube.</ExternalLink>
          </span>
        </SectionHeading>
        <ImageGrid />

        <SectionHeading number="05" title="art" dot="yellow" />
        <NFTLAB />

        <ClosingBand />
      </PageWrapper>
    </ImageProvider>
  );
};
