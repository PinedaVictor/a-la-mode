import React from "react";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getApp } from "firebase/app";
import { Art } from "../office";
import { ExternalLink } from "../atomic/atoms";

export const NFTLAB: React.FC = () => {
  const handleEtsyClick = () => {
    logEvent(getAnalytics(getApp()), "select_content", {
      content_type: "shop-etsy-link",
    });
  };

  return (
    <>
      <section className=" grid mt-4 mb-10 w-screen p-5  md:grid-cols-2 lg:grid-cols-3  lg:pr-1">
        <div className="p-5 md:text-right">
          <p className="font-SFR text-lg lowercase text-offWhite/80 md:ml-auto max-w-[16rem]">
            original art and custom travel posters inspired by my adventures.
          </p>
          <div className="mt-6">
            <ExternalLink
              link="https://www.etsy.com/shop/DreamlikedigitalCo?ref=dashboard-header"
              onClick={handleEtsyClick}
            >
              {/* a highlighter swipe: yellow marker across the lower part of
                  the words, slightly crooked, darker where the pen paused */}
              <span className="inline-block -rotate-2 px-2 font-BR text-3xl lowercase text-offBlack [background:linear-gradient(100deg,transparent_2%,#e6a902_4%,#e6a902_93%,#c48f00_96%,transparent_98%)] transition hover:rotate-0">
                shop on etsy →
              </span>
            </ExternalLink>
          </div>
        </div>
        <div className="drop-shadow-[25px_35px_35px_rgba(0,0,0,0.50)] ">
          <Art />
        </div>
      </section>
    </>
  );
};
