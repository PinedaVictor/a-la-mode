import { type FC, useLayoutEffect, useRef } from "react";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getApp } from "firebase/app";
import { Comment } from "../elements/clients/Comment";
import { MsgIcon } from "../../assets/icons/MsgIcon";
import { useContactModal } from "../header/ContactModalContext";
import { useScrollReveal } from "../header/ScrollRevealContext";
import { NewsletterEmbed } from "../atomic/molecules/NewsletterEmbed";
import { SectionLabel } from "./SectionLabel";
import { useInView } from "./useInView";

const HEADER_HEIGHT = 56;

const PERKS = [
  { mark: "bg-red rounded-full", text: "real costs, down to the bus fare" },
  { mark: "bg-blue", text: "honest ratings. not everything gets a 10" },
  { mark: "triangle", text: "where i'd eat, stay, and skip" }
];

// Hero right half on the home page: a Herbert Bayer style poster for the
// beehiiv newsletter, with the signup form built in. Replaces the old
// "Updates" list. The chat CTA at the top is the same one as before and
// still drives the header's chat icon reveal.
export const NewsletterPromo: FC = () => {
  const { toggleContact } = useContactModal();
  const { setChatRevealed } = useScrollReveal();
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [posterRef, inView] = useInView<HTMLDivElement>(0.15);

  useLayoutEffect(() => {
    const handleScroll = () => {
      if (!ctaRef.current) return;
      const { top } = ctaRef.current.getBoundingClientRect();
      setChatRevealed(top <= HEADER_HEIGHT);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setChatRevealed]);

  const handleChatClick = () => {
    toggleContact();
    logEvent(getAnalytics(getApp()), "select_content", {
      content_type: "announcements-chat-cta"
    });
  };

  // Shapes start offset/scaled down and settle into place once visible.
  const settle = (hidden: string) =>
    `motion-safe:transition-all motion-safe:duration-1000 motion-safe:ease-out ${
      inView ? "" : hidden
    }`;

  return (
    <div className="h-full w-full bg-offWhite px-3 pt-16 pb-12 sm:px-6 md:px-10 md:pt-20">
      <button
        ref={ctaRef}
        onClick={handleChatClick}
        aria-label="Open contact form"
        className="flex items-end justify-center gap-2 pb-10 w-full"
      >
        <div className="scale-90">
          <Comment comment="chat with me here 👉" />
        </div>
        <div className="scale-125">
          <MsgIcon />
        </div>
      </button>

      <section
        id="newsletter"
        ref={posterRef}
        aria-labelledby="newsletter-heading"
        className="relative mx-auto max-w-xl overflow-hidden border-[6px] border-offBlack bg-offWhite px-5 pt-8 pb-8 md:px-10"
      >
        {/* Composition: a big red sun top right, a blue block bottom left,
            and a black bar cutting across on a diagonal. */}
        <div
          aria-hidden="true"
          className={`absolute -right-14 -top-14 h-40 w-40 rounded-full bg-red sm:-right-16 sm:-top-16 sm:h-56 sm:w-56 md:h-72 md:w-72 ${settle(
            "motion-safe:scale-50 motion-safe:opacity-0"
          )}`}
        />
        <div
          aria-hidden="true"
          className={`absolute -bottom-6 -left-6 h-28 w-28 bg-blue ${settle(
            "motion-safe:-translate-x-full"
          )}`}
        />
        <p
          aria-hidden="true"
          className="absolute right-2 bottom-24 hidden origin-bottom-right -rotate-90 font-SFM text-xs lowercase tracking-[0.4em] text-offBlack/60 sm:block"
        >
          free · one email per trip · no spam
        </p>

        <div className="relative">
          <SectionLabel number="01" label="newsletter" />

          <h2
            id="newsletter-heading"
            className="mt-6 font-BR text-6xl lowercase leading-[0.85] text-offBlack md:text-7xl"
          >
            travel
            <br />
            guides that
            <br />
            scare your
            <br />
            mom.
          </h2>

          <div
            className={`-mx-10 mt-6 -rotate-3 bg-offBlack py-3 pl-10 pr-4 ${settle(
              "motion-safe:-translate-x-full"
            )}`}
          >
            <p className="font-BR text-xl lowercase text-yellow sm:text-2xl md:text-3xl">
              the next trip, in your inbox →
            </p>
          </div>

          <ul className="mt-8 flex flex-col gap-3">
            {PERKS.map((perk) => (
              <li
                key={perk.text}
                className="flex items-center gap-4 font-SFR text-lg lowercase text-offBlack"
              >
                {perk.mark === "triangle" ? (
                  <span
                    aria-hidden="true"
                    className="h-0 w-0 shrink-0 border-x-[10px] border-b-[18px] border-x-transparent border-b-yellow"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 ${perk.mark}`}
                  />
                )}
                {perk.text}
              </li>
            ))}
          </ul>

          {/* beehiiv's form renders its own input and button inside. */}
          <div className="relative -mx-5 mt-8 border-y-4 border-offBlack bg-offWhite pt-2 sm:mx-0 sm:border-x-4 sm:px-2 sm:shadow-[10px_10px_0_0_#e6a902]">
            <NewsletterEmbed />
          </div>
        </div>
      </section>
    </div>
  );
};
