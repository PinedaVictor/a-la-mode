import { type FC, type ReactNode } from "react";
import { useInView } from "./useInView";

type Props = {
  number: string;
  title: string;
  // Colour of the circle behind the number.
  dot?: "red" | "blue" | "yellow";
  children?: ReactNode;
};

const DOT = {
  red: "bg-red",
  blue: "bg-blue",
  yellow: "bg-yellow"
};

// Home page section title: a numbered circle, a big lowercase title and a
// heavy rule that draws itself across the page when it scrolls into view.
export const SectionHeading: FC<Props> = ({
  number,
  title,
  dot = "red",
  children
}) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);

  return (
    <div ref={ref} className="w-full px-5 pt-20 pb-6 md:px-10">
      <div className="flex items-end gap-4">
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-SFM text-lg text-offWhite md:h-16 md:w-16 ${DOT[dot]}`}
        >
          {number}
        </span>
        <h2 className="font-BR text-6xl lowercase leading-[0.8] text-offBlack md:text-8xl">
          {title}
        </h2>
      </div>
      <div
        aria-hidden="true"
        className={`mt-4 h-2 origin-left bg-offBlack motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out ${
          inView ? "scale-x-100" : "motion-safe:scale-x-0"
        }`}
      />
      {children && (
        <div className="mt-4 max-w-2xl font-SFR text-xl lowercase md:text-2xl">
          {children}
        </div>
      )}
    </div>
  );
};
