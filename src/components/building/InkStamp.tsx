import { type FC, useId } from "react";

type Props = {
  text: string;
  sub?: string;
  className?: string;
};

// A rubber stamp pressed a little crooked: double border, uneven ink. Drawn in
// currentColor. The ink is knocked back with a noise mask so it looks inked,
// not printed.
export const InkStamp: FC<Props> = ({ text, sub, className = "" }) => {
  const id = useId().replace(/:/g, "");
  const width = Math.max(170, text.length * 21 + 44);

  return (
    <svg
      viewBox={`0 0 ${width} 74`}
      width={width * 0.82}
      role="img"
      aria-label={sub ? `${text}, ${sub}` : text}
      className={className}
    >
      <defs>
        <filter id={`rough-${id}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="7"
          />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -2.6 0 0 0 2.15" />
          <feComposite in="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#rough-${id})`} fill="none" stroke="currentColor">
        <rect x="3" y="3" width={width - 6} height="68" rx="6" strokeWidth="4" />
        <rect x="10" y="10" width={width - 20} height="54" rx="3" strokeWidth="1.5" />
        <text
          x={width / 2}
          y={sub ? 42 : 49}
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontSize="30"
          letterSpacing="3"
          className="font-BN"
        >
          {text}
        </text>
        {sub && (
          <text
            x={width / 2}
            y="57"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="10"
            letterSpacing="2"
            className="mono"
          >
            {sub}
          </text>
        )}
      </g>
    </svg>
  );
};
