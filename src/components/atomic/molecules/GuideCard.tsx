import { type FC } from "react";
import { Link } from "@tanstack/react-router";
import { type Guide } from "../../../types/guide";
import { guideImageUrl } from "../../../configs/guides";

// Index card: the guide's cover with the place, title, one line, and the
// headline cost underneath, so the grid reads like trips, not book spines.
export const GuideCard: FC<{ guide: Guide }> = ({ guide }) => {
  return (
    <Link
      to="/travel-guides/$slug"
      params={{ slug: guide.slug }}
      className="group flex flex-col overflow-hidden paper rounded-md shadow-[0_20px_40px_-18px_rgba(0,0,0,0.8)] transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="aspect-[4/5] overflow-hidden bg-grey">
        <img
          src={guideImageUrl(guide, guide.cover.src)}
          alt={guide.cover.alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="font-SFR text-xs uppercase tracking-widest text-orange">
          {guide.place}
        </p>
        <h2 className="font-BN text-3xl leading-none text-offBlack">{guide.title}</h2>
        <p className="font-SFR text-sm text-offBlack/80">{guide.tagline}</p>
        {guide.costHeadline && (
          <p className="mt-auto pt-3 font-SFR text-sm font-bold text-offBlack">
            {guide.costHeadline}
          </p>
        )}
        <p className="pt-2 font-BN text-lg text-orange group-hover:underline">
          Read the guide →
        </p>
      </div>
    </Link>
  );
};
