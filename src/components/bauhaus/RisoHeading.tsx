import { type FC } from "react";
import { useInView } from "./useInView";

type Props = {
  text: string;
  // Tailwind text-size classes for the heading.
  size?: string;
  as?: "h1" | "h2" | "p";
  className?: string;
};

// A two-colour overprint: the word printed in blue, then again in red a
// few pixels off. On the dark page the plates are screen-blended, so the
// overlap glows magenta instead of going inky. The plates slide into
// (near) register when the heading scrolls into view.
export const RisoHeading: FC<Props> = ({
  text,
  size = "text-7xl md:text-9xl",
  as: Tag = "h2",
  className = ""
}) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);

  return (
    <div ref={ref} className={`relative isolate ${className}`}>
      <Tag
        className={`relative font-BR mix-blend-screen lowercase leading-[0.8] text-blue ${size}`}
      >
        {text}
      </Tag>
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 mix-blend-screen font-BR lowercase leading-[0.8] text-red motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out ${size} ${
          inView
            ? "translate-x-[5px] translate-y-[4px]"
            : "translate-x-[5px] translate-y-[4px] motion-safe:translate-x-[22px] motion-safe:translate-y-[14px]"
        }`}
      >
        {text}
      </span>
    </div>
  );
};
