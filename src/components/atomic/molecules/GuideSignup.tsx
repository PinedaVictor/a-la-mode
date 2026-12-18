import { type FC } from "react";
import { NewsletterEmbed } from "./NewsletterEmbed";

type Props = {
  heading?: string;
  body?: string;
};

// The email invite on the guide pages. Everything on the page is free to
// read; this is the "want the next one?" ask, not a gate.
export const GuideSignup: FC<Props> = ({
  heading = "Get the next guide in your inbox",
  body = "One email when a new trip drops: real costs, honest ratings, and where I'd eat. No spam."
}) => {
  return (
    <aside className="my-10 rounded-md border-t-4 border-orange bg-white px-5 pt-8 pb-2 text-center text-offBlack shadow-sm ring-1 ring-grey">
      <p className="font-BN text-4xl leading-none">{heading}</p>
      <p className="mx-auto mt-2 max-w-md font-SFR text-sm text-offBlack/70">{body}</p>
      <div className="mx-auto mt-4 max-w-md">
        <NewsletterEmbed />
      </div>
    </aside>
  );
};
