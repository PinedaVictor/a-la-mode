import { type FC } from "react";

// A loose, hand-drawn arrow (pointing right; rotate it with className).
export const HandArrow: FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 120 60"
    aria-hidden="true"
    className={`pointer-events-none ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 40 C 28 52, 58 8, 104 26" />
    <path d="M88 13 L 106 26 L 87 38" />
  </svg>
);
