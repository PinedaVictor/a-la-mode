import { type FC, type ReactNode } from "react";
import { InkStamp } from "./InkStamp";
import { AssistantStage, CurbStage, VexalStage } from "./stages";

type Product = {
  key: string;
  status: "shipped" | "in the lab";
  statusNote?: string;
  label: string;
  name: string;
  pitch: string;
  points: string[];
  tags: string[];
  site: { href: string; text: string };
  // "Follow the build" (a YouTube playlist or video) shows once it's set.
  // None of the three has a build video yet (Dec 2026).
  followUrl?: string;
  stage: ReactNode;
};

const products: Product[] = [
  {
    key: "vexal",
    status: "shipped",
    label: "Developer CLI · open source",
    name: "vexal",
    pitch:
      "Gives developers and AI agents accurate codebase context before they change anything.",
    points: [
      "A built-in dependency graph of your repo",
      "Blast radius: every file a change will touch",
      "Claude Code integration",
    ],
    tags: ["Go", "CLI", "Homebrew", "Open source"],
    site: { href: "https://www.vexal.io/", text: "Visit vexal.io" },
    stage: <VexalStage youtubeId="HjOC-tdid8M" />,
  },
  {
    key: "assistant",
    status: "shipped",
    label: "AI + WhatsApp · Bogotá",
    name: "WhatsApp sales assistant",
    pitch:
      "Furniture stores pay for ads that send customers to WhatsApp. The assistant answers in seconds with the store's real prices and photos, and hands ready buyers to the salesperson.",
    points: [
      "Official WhatsApp Business API",
      "Never makes up prices",
      "A person is always one message away",
    ],
    tags: ["Claude", "WhatsApp API", "Vercel"],
    site: {
      href: "https://assistant.dreamlikedigital.com/",
      text: "Visit the site",
    },
    stage: <AssistantStage />,
  },
  {
    key: "curb",
    status: "in the lab",
    statusNote: "opens feb 7, 2027",
    label: "Junk pickup · South Bay, LA",
    name: "Curb & Gone",
    pitch:
      "Flat-price junk pickup on weeknights after 5 PM and on weekends. See your price, pick a date, done.",
    points: [
      "Price shown upfront, from $89",
      "No need to be home: leave it at the curb",
      "Event bins for schools and camps, $175",
    ],
    tags: ["Next.js", "Cal.com", "Vercel"],
    site: { href: "https://curbandgone.com/", text: "Visit curbandgone.com" },
    stage: <CurbStage />,
  },
];

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
    <path
      d="M4 12 12 4M6 4h6v6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

export const ProductShowcase: FC = () => (
  <section aria-labelledby="products-heading" className="px-5 pt-20">
    <h2 id="products-heading" className="sr-only">
      Products
    </h2>
    <div className="mx-auto flex max-w-6xl flex-col gap-24 lg:gap-32">
      {products.map((p, i) => (
        <article
          key={p.key}
          className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16"
        >
          {/* pitch */}
          <div className={i % 2 === 1 ? "lg:order-2" : "lg:order-1"}>
            <InkStamp
              text={p.status}
              className={`-rotate-[5deg] ${
                p.status === "shipped" ? "text-yellow" : "text-orange"
              }`}
            />
            <p className="mono mt-6 text-[11px] uppercase tracking-[0.2em] text-offWhite/60">
              {p.label}
              {p.statusNote && <span className="text-orange"> · {p.statusNote}</span>}
            </p>
            <h3 className="mt-2 font-TY text-4xl font-bold sm:text-5xl">
              {p.name}
            </h3>
            <p className="mt-4 font-SFR text-xl leading-relaxed text-offWhite/90">
              {p.pitch}
            </p>
            <ul className="mt-5 space-y-2 font-SFR text-lg text-offWhite/80">
              {p.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-orange" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={p.site.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-offWhite px-6 py-3 font-SFM text-offBlack transition hover:-translate-y-0.5 hover:bg-yellow"
              >
                {p.site.text}
                <Arrow />
              </a>
              {p.followUrl && (
                <a
                  href={p.followUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-offWhite/70 px-6 py-2.5 font-SFM transition hover:-translate-y-0.5 hover:border-offWhite"
                >
                  Follow the build
                </a>
              )}
            </div>
            <p className="mono mt-6 text-[11px] uppercase tracking-[0.16em] text-offWhite/40">
              {p.tags.join(" · ")}
            </p>
          </div>

          {/* stage */}
          <div className={`order-first ${i % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
            {p.stage}
          </div>
        </article>
      ))}

      <p className="text-center font-SFR text-lg text-offWhite/60">
        {"Older experiments and open-source templates live on "}
        <a
          href="https://github.com/PinedaVictor"
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange underline"
        >
          GitHub
        </a>
        .
      </p>
    </div>
  </section>
);
