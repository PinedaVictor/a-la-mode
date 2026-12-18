import { type FC, useLayoutEffect, useRef } from "react";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getApp } from "firebase/app";
import { Comment } from "../elements/clients/Comment";
import { MsgIcon } from "../../assets/icons/MsgIcon";
import { useContactModal } from "../header/ContactModalContext";
import { useScrollReveal } from "../header/ScrollRevealContext";
import { NewsletterEmbed } from "../atomic/molecules/NewsletterEmbed";
import stampPhoto from "../../assets/images/hero-images/IMG_1335.webp";
import { Stamp } from "./Stamp";
import { Postmark } from "./Postmark";
import { HandArrow } from "./HandArrow";
import { useInView } from "./useInView";

const HEADER_HEIGHT = 56;

// Hero right half on the home page: the beehiiv newsletter as an airmail
// letter. The chat CTA at the top is the same one as before and still
// drives the header's chat icon reveal.
export const NewsletterPromo: FC = () => {
  const { toggleContact } = useContactModal();
  const { setChatRevealed } = useScrollReveal();
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [letterRef, inView] = useInView<HTMLDivElement>(0.2);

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

  return (
    <div className="h-full w-full px-3 pt-16 pb-12 sm:px-6 md:px-10 md:pt-20">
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
        aria-labelledby="newsletter-heading"
        className="scroll-mt-20"
      >
        <p className="font-BR text-5xl lowercase leading-[0.85] text-offWhite sm:text-6xl xl:text-7xl">
          letters from somewhere<span className="text-red">.</span>
        </p>
        <h2
          id="newsletter-heading"
          className="mt-5 font-SFR text-lg lowercase text-offWhite/80"
        >
          the newsletter:{" "}
          <span className="font-SFM text-offWhite">
            travel guides that scare your mom
          </span>
        </h2>

        {/* The envelope, landscape: airmail stripes around a sheet of cream
            paper. On wide screens its left end slides under the photo
            carousel (Home.tsx stacks the carousel above it), so the
            content is padded in past the covered strip. */}
        <div
          ref={letterRef}
          className={`airmail relative mt-8 p-[10px] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] lg:-ml-40 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out ${
            inView
              ? "sm:rotate-1"
              : "motion-safe:translate-y-6 motion-safe:-rotate-1"
          }`}
        >
          <div className="paper relative px-5 pt-6 pb-6 sm:px-8 sm:pt-8 lg:pl-36">
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              {/* the letter */}
              <div className="max-w-sm font-SFR text-base lowercase leading-relaxed text-offBlack sm:text-lg">
                <p className="inline-block bg-blue px-2 py-1 font-SFM text-xs tracking-[0.2em] text-offWhite">
                  par avion · by air mail
                </p>
                <p className="mt-5">hola,</p>
                <p className="mt-2">
                  one email every time i get back from somewhere: what it
                  actually cost, what was worth it, what wasn't, and where
                  i'd eat again.
                </p>
                <p className="mt-2">no spam. unsubscribe whenever.</p>
                <p className="mt-3 font-BR text-3xl leading-none">— v.</p>
              </div>

              {/* stamp + postmark, top right like a real envelope */}
              <div className="relative mr-2 shrink-0 self-end sm:self-auto">
                <Stamp className="h-28 w-[5.5rem] rotate-3 sm:h-32 sm:w-24">
                  <img
                    src={stampPhoto}
                    alt=""
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1 left-1 font-BR text-sm leading-none text-offWhite drop-shadow">
                    vn
                  </span>
                </Stamp>
                <Postmark
                  ring="travel guides that scare your mom · "
                  center="2026"
                  sub="by air"
                  className="absolute -left-24 top-12 w-52 -rotate-12 text-red sm:-left-28 sm:w-60"
                />
              </div>
            </div>

            {/* the address block is where the signup form goes */}
            <div className="relative mt-6">
              <div className="flex items-center gap-3">
                <p className="font-SFM text-sm lowercase tracking-[0.2em] text-offBlack/70">
                  deliver to
                </p>
                <HandArrow className="h-6 w-12 rotate-12 text-red" />
              </div>
              <div className="-mx-5 mt-2 border-y-2 border-dashed border-offBlack/40 pt-2 sm:mx-0 sm:border-2">
                <NewsletterEmbed />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
