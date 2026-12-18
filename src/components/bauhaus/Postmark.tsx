import { type FC, useId } from "react";

type Props = {
  ring: string;
  center: string;
  sub?: string;
  className?: string;
};

// A round cancellation mark with text running around the ring and wavy
// lines trailing off to the right. Drawn in currentColor, meant to be
// overprinted (multiply) across a stamp.
export const Postmark: FC<Props> = ({ ring, center, sub, className = "" }) => {
  const id = useId();
  const pathId = `postmark-${id}`;

  return (
    <svg
      viewBox="0 0 260 120"
      aria-hidden="true"
      className={`ink pointer-events-none ${className}`}
    >
      <defs>
        <path
          id={pathId}
          d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0"
        />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="56" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="31" strokeWidth="1.5" />
        {[42, 56, 70, 84].map((y) => (
          <path
            key={y}
            d={`M122 ${y} q 11 -9 22 0 t 22 0 t 22 0 t 22 0 t 22 0 t 22 0`}
            strokeWidth="2.5"
          />
        ))}
      </g>
      <text
        fill="currentColor"
        fontSize="10.5"
        letterSpacing="2.2"
        className="font-SFM lowercase"
      >
        <textPath href={`#${pathId}`}>{ring}</textPath>
      </text>
      <text
        x="60"
        y={sub ? 60 : 65}
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
        className="font-BR"
      >
        {center}
      </text>
      {sub && (
        <text
          x="60"
          y="76"
          textAnchor="middle"
          fill="currentColor"
          fontSize="9"
          letterSpacing="1.5"
          className="font-SFM lowercase"
        >
          {sub}
        </text>
      )}
    </svg>
  );
};
