import { type FC, useEffect, useRef, useState } from "react";
import { useInView } from "../bauhaus/useInView";

// Each product gets a "stage": a panel drawn in that product's own brand
// colours, with something moving in it, so the page reads like a showcase
// rather than a list of cards.

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ── vexal: navy terminal that types out an impact scan ──────────────────── */

const VX_LINES = [
  "$ vx impact",
  "",
  "  scanning 47 files...        ✓",
  "  resolving deps...           ✓",
  "  detecting edge bloat...     ✓",
  "",
  "  3 unused exports found",
  "  2 circular deps flagged",
  "",
  "  ───────────────────────────",
  "  context loaded   0.4s",
  "  agents: ready",
];

export const VexalStage: FC<{ youtubeId: string }> = ({ youtubeId }) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion()) {
      setShown(VX_LINES.length);
      return;
    }
    const timer = window.setInterval(() => {
      setShown((n) => {
        if (n >= VX_LINES.length) {
          window.clearInterval(timer);
          return n;
        }
        return n + 1;
      });
    }, 260);
    return () => window.clearInterval(timer);
  }, [inView]);

  const done = shown >= VX_LINES.length;

  return (
    <div
      ref={ref}
      className="grain vx-grid relative overflow-hidden rounded-3xl bg-[#0b1220] px-5 pb-8 pt-8 sm:px-10 sm:pt-10"
    >
      {/* green glow, top right */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#10b981] opacity-20 blur-3xl" />

      <p className="relative font-BN text-5xl leading-none tracking-wide text-[#e2e8f0] sm:text-6xl">
        vexal
      </p>

      {/* terminal */}
      <div className="relative mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#060a13] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="mono ml-3 text-[11px] text-white/40">~/my-repo</span>
        </div>
        <pre className="mono min-h-[17.5rem] overflow-hidden whitespace-pre px-4 py-4 text-[12px] leading-[1.45rem] text-[#cbd5e1] sm:text-[13px]">
          {VX_LINES.slice(0, shown).map((line, i) => (
            <div
              key={i}
              className={
                line.startsWith("$")
                  ? "text-white"
                  : line.includes("✓") || line.includes("ready")
                    ? "text-[#34d399]"
                    : line.includes("found") || line.includes("flagged")
                      ? "text-[#fbbf24]"
                      : ""
              }
            >
              {line || " "}
            </div>
          ))}
          <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-[#34d399]" />
        </pre>
      </div>

      {/* the YouTube demo as a tilted card; click swaps in the player */}
      <div
        className={`relative mx-auto mt-6 w-[88%] transition-all duration-700 sm:absolute sm:bottom-8 sm:right-8 sm:mt-0 sm:w-[46%] ${
          done || playing
            ? "translate-y-0 rotate-[3deg] opacity-100"
            : "translate-y-6 rotate-[8deg] opacity-0"
        } ${playing ? "!rotate-0 sm:!w-[calc(100%-4rem)]" : ""}`}
      >
        <div className="overflow-hidden rounded-xl border-4 border-[#0b1220] bg-black shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)]">
          <div className="relative aspect-video">
            {playing ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title="vexal demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 h-full w-full"
                aria-label="Play the vexal demo video"
              >
                <img
                  src="/building/vexal-demo.jpg"
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10b981] shadow-lg transition-transform group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-[#0b1220]">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
        {!playing && (
          <p className="mono mt-2 text-center text-[11px] uppercase tracking-[0.18em] text-white/50">
            watch the demo
          </p>
        )}
      </div>
    </div>
  );
};

/* ── WhatsApp assistant: the real screen recording in a phone, on DLD's
      Bayer shapes, with the salesperson's alert sliding in ──────────────── */

export const AssistantStage: FC = () => {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const video = useRef<HTMLVideoElement>(null);
  const [alert, setAlert] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (!reducedMotion()) video.current?.play().catch(() => {});
    const t = window.setTimeout(() => setAlert(true), reducedMotion() ? 0 : 2200);
    return () => window.clearTimeout(t);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="grain relative overflow-hidden rounded-3xl bg-[#ebf2fa] px-5 pb-10 pt-8 sm:px-10 sm:pt-10"
    >
      {/* Bayer shapes: sun, tilted bar, square, triangle */}
      <div
        className={`absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#e8581a] transition-transform duration-1000 ease-out sm:h-[26rem] sm:w-[26rem] ${
          inView ? "scale-100" : "scale-0"
        }`}
      />
      <div
        className={`absolute left-[-10%] top-[58%] h-10 w-[130%] -rotate-[14deg] bg-[#14171a] transition-transform delay-200 duration-1000 ease-out ${
          inView ? "translate-x-0" : "-translate-x-full"
        }`}
      />
      <div className="absolute -right-3 top-[30%] h-12 w-12 -rotate-[14deg] bg-[#d4a017] sm:right-6 sm:h-16 sm:w-16" />
      <svg viewBox="0 0 100 87" className="absolute bottom-6 left-6 h-14 w-14 fill-[#1f4fbf] sm:h-20 sm:w-20" aria-hidden="true">
        <path d="M50 0 100 87H0z" />
      </svg>

      <p className="relative font-BR text-4xl leading-[0.95] text-[#14171a] sm:text-5xl">
        whatsapp sales
        <br />
        <span className="text-[#e8581a]">assistant.</span>
      </p>

      <div className="relative mt-6 flex justify-center">
        {/* phone */}
        <div className="relative w-[15.5rem] rotate-[4deg] rounded-[2.6rem] bg-[#14171a] p-2.5 shadow-[18px_18px_0_#d4a017] sm:w-[17rem]">
          <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
          <div className="overflow-hidden rounded-[2.1rem] bg-black">
            <video
              ref={video}
              className="block aspect-[9/16] w-full object-cover"
              src="/building/assistant-demo.mp4"
              poster="/building/assistant-demo.jpg"
              muted
              loop
              playsInline
              preload="none"
              aria-label="Screen recording: a customer asks the assistant about a sofa on WhatsApp and gets prices and photos back"
            />
          </div>
        </div>

        {/* the salesperson's alert */}
        <div
          className={`absolute -left-1 bottom-6 w-[15rem] rounded-xl bg-[#1f2c34] p-3 text-left text-[12px] leading-snug text-[#e9edef] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)] transition-all duration-500 sm:left-0 sm:w-[17rem] ${
            alert ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          aria-hidden={!alert}
        >
          <p className="mb-1 text-[10px] uppercase tracking-[0.14em] text-[#25d366]">
            to the salesperson
          </p>
          <p>
            🔔 <b>New customer to follow up</b>
          </p>
          <p className="mt-1">
            <b>Customer:</b> Carlos
          </p>
          <p className="mt-1 text-[#e9edef]/85">
            Wants the Verona sofa in olive green corduroy, delivered to Chía,
            within 2 weeks.
          </p>
        </div>
      </div>

      <p className="mono relative mt-8 text-right text-[10px] uppercase tracking-[0.2em] text-[#14171a]/70">
        real recording · typing sped up · demo store
      </p>
    </div>
  );
};

/* ── Curb & Gone: the orange poster, the truck rolls in ──────────────────── */

export const CurbStage: FC = () => {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);

  return (
    <div
      ref={ref}
      className="grain relative overflow-hidden rounded-3xl bg-[#e8590c] px-5 pt-8 sm:px-10 sm:pt-10"
    >
      {/* late-afternoon shadow falling across the poster */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_100%,rgba(0,0,0,0.35),transparent_60%)]" />

      <p className="relative font-BN text-[4.2rem] leading-[0.86] text-[#faf7f2] sm:text-[6.5rem]">
        leave
        <br />
        it out.
      </p>
      <p className="relative mt-1 text-right font-BN text-[4.2rem] leading-[0.86] text-[#16130f] sm:text-[6.5rem]">
        gone
        <br />
        tonight.
      </p>

      {/* price sticker */}
      <div className="absolute left-5 top-[40%] z-10 flex h-24 w-24 -rotate-12 flex-col items-center justify-center rounded-full bg-[#16130f] text-center text-[#faf7f2] shadow-lg sm:left-10 sm:h-28 sm:w-28">
        <span className="mono text-[10px] uppercase tracking-[0.15em] text-[#ffe8d6]">from</span>
        <span className="font-BN text-4xl leading-none text-[#e8590c] sm:text-5xl">$89</span>
      </div>

      <div className="relative -mx-5 mt-4 h-[12rem] sm:-mx-10 sm:h-[16rem]">
        {inView && (
          <img
            src="/building/curb-truck.webp"
            alt="A silver Tacoma pickup with a full load wrapped in teal plastic"
            className="truck-in absolute -bottom-2 left-[-4%] w-[96%] max-w-none sm:w-[100%] drop-shadow-[0_18px_14px_rgba(0,0,0,0.35)]"
          />
        )}
      </div>
    </div>
  );
};
