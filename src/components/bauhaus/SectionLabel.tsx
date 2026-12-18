import { type FC } from "react";

type Props = {
  number: string;
  label: string;
  className?: string;
};

// Small numbered kicker, e.g. "01 ── newsletter". Bayer's universal
// alphabet was lowercase only, so these are too.
export const SectionLabel: FC<Props> = ({
  number,
  label,
  className = "text-offBlack"
}) => (
  <p
    className={`flex items-center gap-3 font-SFM text-sm lowercase tracking-[0.25em] ${className}`}
  >
    <span>{number}</span>
    <span aria-hidden="true" className="h-[3px] w-10 bg-current" />
    <span>{label}</span>
  </p>
);
