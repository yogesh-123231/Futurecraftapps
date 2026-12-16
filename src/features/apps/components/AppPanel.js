import { CountUp, Reveal, Tilt } from "@/components/motion";
import { Icon, Sparkle } from "@/components/ui";
import ExcelMock from "./mocks/ExcelMock";
import ScanMock from "./mocks/ScanMock";
import TableMock from "./mocks/TableMock";
import MoreDock from "./MoreDock";

const mocks = { excel: ExcelMock, scan: ScanMock, table: TableMock };
// floating tags sit around the phone, never on top of it
const chipSpots = ["left-[2%] top-[10%]", "right-[0%] top-[36%]", "left-[3%] bottom-[8%]"];

/** Reveal-on-scroll on desktop; plain wrapper inside the mobile slider. */
function Rise({ slide, delay = 0, className = "", children }) {
  if (slide) return <div className={className}>{children}</div>;
  return (
    <Reveal delay={delay} className={className}>
      {children}
    </Reveal>
  );
}

/**
 * variant "stack": desktop sticky stacking card, sized to fit one screen.
 * variant "slide": mobile card that slides left as the next one arrives (see AppsCarousel).
 */
export default function AppPanel({ app, index, total, variant = "stack" }) {
  const slide = variant === "slide";
  const { theme } = app;
  const Mock = mocks[app.mock];

  const articleClass = slide
    ? "absolute inset-0 flex flex-col overflow-hidden rounded-[28px] p-5"
    : "sticky grid h-[calc(100svh-150px)] max-h-[800px] min-h-[560px] grid-cols-[1.05fr_1fr] gap-8 overflow-hidden rounded-[40px] p-[clamp(28px,4.5svh,52px)] shadow-[0_-24px_60px_rgba(0,0,0,.45)] [transform:translateZ(0)]";

  return (
    <article
      className={articleClass}
      style={{
        background: theme.bg,
        color: theme.ink,
        ...(slide ? {} : { top: `${84 + index * 16}px`, zIndex: index + 1 }),
      }}
    >
      {slide && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 bottom-0 select-none font-display text-[240px] leading-none text-transparent [-webkit-text-stroke:2px_rgba(11,27,31,.14)]"
        >
          {app.letter}
        </div>
      )}

      {/* ---------- copy: three groups with even spacing ---------- */}
      <div className={`relative z-[2] flex flex-col ${slide ? "" : "justify-center"}`}>
        <Rise slide={slide}>
          <span
            className="inline-block rounded-full border-2 px-3 py-0.5 text-sm font-bold"
            style={{ borderColor: theme.ink }}
          >
            0{index + 1} / 0{total}
          </span>
          <div className={`flex items-center gap-3 ${slide ? "mt-3" : "mt-5"}`}>
            <div
              className={`flex shrink-0 items-center justify-center rounded-2xl ${slide ? "h-11 w-11" : "h-14 w-14"}`}
              style={{ background: theme.accent }}
            >
              <Icon name={app.icon} size={slide ? 24 : 30} color="#fff" />
            </div>
            <h3
              className={`m-0 font-display font-normal leading-none ${
                slide ? "text-[clamp(44px,15vw,64px)]" : "text-[clamp(52px,min(7vw,11svh),100px)]"
              }`}
            >
              {app.name}
            </h3>
          </div>
          <p className={`mb-0 mt-3 font-bold ${slide ? "text-base" : "text-xl"}`}>{app.tagline}</p>
          <p
            className={`m-0 mt-3 ${
              slide ? "line-clamp-4 text-[14px] leading-[1.5]" : "max-w-[560px] text-[16px] leading-[1.6]"
            }`}
          >
            {app.longDescription}
          </p>
        </Rise>

        <Rise slide={slide} delay={120} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 max-[900px]:mt-3">
          <div className="whitespace-nowrap">
            <CountUp
              value={app.downloads}
              className={`font-display leading-none ${slide ? "text-[34px]" : "text-[clamp(40px,6.5svh,56px)]"}`}
            />
            <span className="ml-2 text-sm font-bold">downloads</span>
          </div>
          <a
            href={app.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] font-bold text-white transition-transform duration-200 hover:scale-105"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3l15 9-15 9z" fill="#c6f432" />
            </svg>
            Get it on Google Play
          </a>
        </Rise>

        <Rise slide={slide} delay={200}>
          <MoreDock items={app.more} size={slide ? 44 : 56} ink={theme.ink} />
        </Rise>
      </div>

      {/* ---------- stage ---------- */}
      {slide ? (
        <div className="relative z-[1] mt-3 flex min-h-[90px] flex-1 justify-center overflow-hidden">
          <div className="shrink-0 origin-top scale-[.82]">
            <Mock fixed />
          </div>
        </div>
      ) : (
        <div className="relative flex min-h-0 items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute select-none font-display text-[min(460px,54svh)] leading-none text-transparent [-webkit-text-stroke:3px_rgba(11,27,31,.16)]"
          >
            {app.letter}
          </div>
          <Sparkle size={36} color={theme.accent} className="right-[6%] top-[4%]" />
          <Sparkle size={22} color={theme.ink} className="bottom-[4%] right-[18%]" />
          {app.features.map((f, i) => (
            <div
              key={f}
              className={`absolute z-[3] animate-bob rounded-full bg-white px-4 py-2 text-sm font-bold shadow-[0_12px_28px_rgba(11,27,31,.2)] ${chipSpots[i]}`}
              style={{ animationDelay: `${i * 1.1}s`, color: theme.ink }}
            >
              {f}
            </div>
          ))}
          <Tilt className="relative z-[2]">
            <Mock />
          </Tilt>
        </div>
      )}
    </article>
  );
}