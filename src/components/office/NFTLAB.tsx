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
      <section className=" bg-offWhite grid mt-4 mb-10 w-screen p-5  md:grid-cols-2 lg:grid-cols-3  lg:pr-1">
        <div className="p-5 md:text-right">
          <p className="font-SFR text-lg lowercase md:ml-auto max-w-[16rem]">
            original art and custom travel posters inspired by my adventures.
          </p>
          <div className="mt-6">
            <ExternalLink
              link="https://www.etsy.com/shop/DreamlikedigitalCo?ref=dashboard-header"
              onClick={handleEtsyClick}
            >
              <span className="font-BR text-2xl lowercase text-offBlack">
                <span className="border-b-[3px] border-red pb-0.5">
                  shop on etsy →
                </span>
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
