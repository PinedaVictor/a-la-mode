import { useEffect, useRef } from "react";

export const NewsletterEmbed: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const script = document.createElement("script");
    script.src = "https://subscribe-forms.beehiiv.com/v3/loader.js";
    script.async = true;
    script.setAttribute("data-beehiiv-form", "2eefd0f5-658f-43aa-8a26-8365b3acdcb6");
    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current?.contains(script)) {
        containerRef.current.removeChild(script);
      }
    };
  }, []);

  // The form lives in beehiiv's iframe, so its colours can't be styled from
  // here. A light colour scheme stops the browser painting an opaque white
  // backdrop behind it on this dark site. beehiiv's form background is a
  // pale blue (~#EBF2FA); brightening 10% turns it pure white, and multiply
  // then makes white take on exactly the paper it sits on.
  return (
    <div
      ref={containerRef}
      className="mix-blend-multiply [filter:brightness(1.1)]"
      style={{ colorScheme: "light" }}
    />
  );
};
