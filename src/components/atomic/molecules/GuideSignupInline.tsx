import { useEffect, useRef, useState, type FC } from "react";
import { getAnalytics, logEvent } from "firebase/analytics";
import { getApp } from "firebase/app";
import { NewsletterEmbed } from "./NewsletterEmbed";

type Props = {
  // Positioning for the wrapper; it must be relative or absolute, since the
  // popover is placed against it.
  className?: string;
};

// The email invite at the top of the guides index: a small button that opens
// the GuideSignup form in a popover. It replaces the signup that sat below the
// grid (which drifted further down with every new guide) and, being one line
// tall and laid over the page when open, never pushes the cards down.
export const GuideSignupInline: FC<Props> = ({ className = "relative" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const toggle = () => {
    if (!open) {
      logEvent(getAnalytics(getApp()), "select_content", {
        content_type: "travel-guides-signup-open",
      });
    }
    setOpen(!open);
  };

  return (
    <div ref={ref} className={className}>
      <button
        onClick={toggle}
        aria-expanded={open}
        aria-controls="guide-signup-popover"
        className="whitespace-nowrap rounded-full border-l-4 border-orange paper px-4 py-2 font-BN text-xl leading-none text-offBlack shadow-[0_12px_24px_-14px_rgba(0,0,0,0.8)] transition-transform hover:-translate-y-0.5"
      >
        📬 get new guides by email
      </button>
      {open && (
        <div
          id="guide-signup-popover"
          className="absolute left-0 top-full z-30 mt-2 w-[calc(100vw-2.5rem)] sm:left-auto sm:right-0 sm:w-[26rem]"
        >
          <aside className="relative overflow-hidden rounded-md border-t-4 border-orange paper px-5 pt-6 text-center text-offBlack shadow-[0_20px_40px_-18px_rgba(0,0,0,0.8)]">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-2 z-10 font-SFR text-2xl leading-none text-offBlack/60 hover:text-offBlack"
            >
              ×
            </button>
            <p className="font-BN text-3xl leading-none">
              Get the next guide in your inbox
            </p>
            <p className="mx-auto mt-2 max-w-sm font-SFR text-sm text-offBlack/70">
              One email when a new trip drops: real costs, honest ratings, and
              where I&apos;d eat. No spam.
            </p>
            {/* beehiiv's form frame has wide built-in padding around the
                field; the negative margins trim it so the field gets the
                popover's full width on phones. */}
            <div className="-mx-12 -mt-12 -mb-8">
              <NewsletterEmbed />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
