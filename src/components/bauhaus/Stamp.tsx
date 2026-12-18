import { type FC, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

// A postage stamp: perforated white edge (the .stamp class in App.css)
// around whatever is inside, usually a photo or a little Bauhaus figure.
export const Stamp: FC<Props> = ({ children, className = "" }) => (
  <div className={`stamp inline-block ${className}`}>
    <div className="relative h-full w-full overflow-hidden">{children}</div>
  </div>
);
