import { CountUp, Reveal, Tilt } from "@/components/motion";
import { Icon, Sparkle } from "@/components/ui";
import ExcelMock from "./mocks/ExcelMock";
import ScanMock from "./mocks/ScanMock";
import TableMock from "./mocks/TableMock";

const mocks = { excel: ExcelMock, scan: ScanMock, table: TableMock };
const chipSpots = [
  "left-[0%] top-[12%]",
  "right-[0%] top-[38%]",
  "left-[4%] bottom-[8%]",
];

export default function AppPanel({ app, index, total }) {
  const { theme } = app;
  const Mock = mocks[app.mock];

  return (
    <article
      className="sticky grid grid-cols-[1.05fr_1fr] gap-8 overflow-hidden rounded-[40px] p-12 shadow-[0_-24px_60px_rgba(0,0,0,.45)] max-[900px]:static max-[900px]:grid-cols-1 max-[900px]:p-7"
      style={{ background: theme.bg, color: theme.ink, top: `${88 + index * 22}px` }}
    >
      {/* ---------- copy ---------- */}
      <div className="relative z-[2] flex flex-col justify-center">
        <Reveal>
          <span
            className="inline-block rounded-full border-2 px-3.5 py-1 text-sm font-bold"
            style={{ borderColor: theme.ink }}
          >
            0{index + 1} / 0{total}
          </span>
          <div className="mt-6 flex items-center gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
              style={{ background: theme.accent }}
            >
              <Icon name={app.icon} size={30} color="#fff" />
            </div>
            <h3 className="m-0 font-display text-[clamp(52px,7vw,100px)] font-normal leading-none">{app.name}</h3>
          </div>
          <p className="mb-4 mt-3 text-xl font-bold">{app.tagline}</p>
          <p className="m-0 max-w-[560px] text-[17px] leading-[1.65]">{app.longDescription}</p>
        </Reveal>

        <Reveal delay={150} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <div>
            <CountUp value={app.downloads} className="font-display text-[56px] leading-none" />
            <span className="ml-2 font-bold">downloads</span>
          </div>
          <a
            href={app.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-bold text-white transition-transform duration-200 hover:scale-105"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3l15 9-15 9z" fill="#c6f432" />
            </svg>
            Get it on Google Play
          </a>
        </Reveal>

        {app.more.length > 0 && (
          <Reveal delay={250} className="mt-7">
            <div className="mb-3 text-sm font-bold uppercase tracking-[2px]">More products</div>
            <div className="flex flex-wrap gap-2">
              {app.more.map((m) => (
                <a
                  key={m.name}
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-white"
                  style={{ borderColor: theme.ink }}
                >
                  {m.name}
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {/* ---------- stage ---------- */}
      <div className="relative flex min-h-[560px] items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute select-none font-display text-[440px] leading-none text-transparent [-webkit-text-stroke:3px_rgba(11,27,31,.16)]"
        >
          {app.letter}
        </div>
        <Sparkle size={36} color={theme.accent} className="right-[8%] top-[6%]" />
        <Sparkle size={22} color={theme.ink} className="bottom-[6%] right-[22%]" />

        {app.features.map((f, i) => (
          <div
            key={f}
            className={`absolute z-[3] animate-bob rounded-full bg-white px-4 py-2 text-sm font-bold shadow-[0_12px_28px_rgba(11,27,31,.2)] max-[900px]:hidden ${chipSpots[i]}`}
            style={{ animationDelay: `${i * 1.1}s`, color: theme.ink }}
          >
            {f}
          </div>
        ))}

        <Tilt className="relative z-[2]">
          <Mock />
        </Tilt>
      </div>
    </article>
  );
}
