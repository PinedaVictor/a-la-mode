import { type FC } from "react";
import { NewsletterEmbed } from "./NewsletterEmbed";

type Props = {
  className?: string;
};

// The compact email invite at the top of the guides index, beside the title.
// It replaces the full GuideSignup that sat below the grid, which drifted
// further down with every new guide.
export const GuideSignupInline: FC<Props> = ({ className = "" }) => {
  return (
    <aside
      className={`overflow-hidden rounded-md border-t-4 border-orange paper px-5 pt-5 text-center text-offBlack shadow-[0_20px_40px_-18px_rgba(0,0,0,0.8)] ${className}`}
    >
      <p className="font-BN text-3xl leading-none">
        Get the next guide in your inbox
      </p>
      <p className="mx-auto mt-2 max-w-sm font-SFR text-sm text-offBlack/70">
        One email when a new trip drops: real costs, honest ratings, and where
        I&apos;d eat. No spam.
      </p>
      {/* beehiiv's form frame has wide built-in padding around the field; the
          negative margins trim it so the field gets the box's full width and
          the box stays short. Some room is left below for its messages. */}
      <div className="-mx-12 -mt-12 -mb-8">
        <NewsletterEmbed />
      </div>
    </aside>
  );
};
