import { CountUp, Reveal, Tilt } from "@/components/motion";
import { Icon, PlayButton, Sparkle } from "@/components/ui";
import ExcelMock from "./mocks/ExcelMock";
import ScanMock from "./mocks/ScanMock";
import TableMock from "./mocks/TableMock";
import MoreDock from "./MoreDock";
import FitPhone from "./FitPhone";

const mocks = { excel: ExcelMock, scan: ScanMock, table: TableMock };
// floating tags sit around the phone, never on top of it
const chipSpots = ["left-[2%] top-[10%]", "right-[0%] top-[36%]", "left-[3%] bottom-[8%]"];

function Rise({ mobile, delay = 0, className = "", children }) {
  if (mobile) return <div className={className}>{children}</div>;
  return (
    <Reveal delay={delay} className={className}>
      {children}
    </Reveal>
  );
}

export default function AppPanel({ app, index, total, mobile = false }) {
  const { theme } = app;
  const Mock = mocks[app.mock];

  const articleClass = mobile
    ? "relative flex flex-col justify-between gap-6 overflow-hidden rounded-[28px] p-5 max-[350px]:px-4"
    : "sticky grid h-[calc(100svh-64px)] max-h-[860px] min-h-[560px] grid-cols-[1.05fr_1fr] gap-8 overflow-hidden rounded-[40px] p-[clamp(28px,4.5svh,52px)] shadow-[0_-24px_60px_rgba(0,0,0,.45)] [transform:translateZ(0)]";

  return (
    <article
      className={articleClass}
      style={{
        background: theme.bg,
        color: theme.ink,
        ...(mobile ? {} : { top: `${16 + index * 16}px`, zIndex: index + 1 }),
      }}
    >
      {mobile && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 bottom-0 select-none font-display text-[240px] leading-none text-transparent [-webkit-text-stroke:2px_rgba(11,27,31,.14)]"
        >
          {app.letter}
        </div>
      )}

      {/* ---------- copy: three groups with even spacing ---------- */}
      <div className={`relative z-[2] flex flex-col ${mobile ? "" : "justify-center"}`}>
        <Rise mobile={mobile}>
          <span
            className="inline-block rounded-full border-2 px-3 py-0.5 text-sm font-bold"
            style={{ borderColor: theme.ink }}
          >
            0{index + 1} / 0{total}
          </span>
          <div className={`flex items-center gap-3 ${mobile ? "mt-3" : "mt-5"}`}>
            <div
              className={`flex shrink-0 items-center justify-center rounded-2xl ${mobile ? "h-11 w-11" : "h-14 w-14"}`}
              style={{ background: theme.accent }}
            >
              <Icon name={app.icon} size={mobile ? 24 : 30} color="#fff" />
            </div>
            <h3
              className={`m-0 font-display font-normal leading-none ${
                mobile ? "text-[clamp(44px,15vw,64px)]" : "text-[clamp(52px,min(7vw,11svh),100px)]"
              }`}
            >
              {app.name}
            </h3>
          </div>
          <p className={`mb-0 mt-3 font-bold ${mobile ? "text-base" : "text-xl"}`}>{app.tagline}</p>
          <p
            className={`m-0 mt-3 ${
              mobile ? "line-clamp-3 min-h-[4.5em] text-[14px] leading-[1.5]" : "max-w-[560px] text-[16px] leading-[1.6]"
            }`}
          >
            {app.longDescription}
          </p>
        </Rise>

        <Rise mobile={mobile} delay={120} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 max-[900px]:mt-3 max-[900px]:flex-col max-[900px]:items-start">
          <div className="whitespace-nowrap">
            <CountUp
              value={app.downloads}
              className={`font-display leading-none ${mobile ? "text-[34px]" : "text-[clamp(40px,6.5svh,56px)]"}`}
            />
            <span className="ml-2 text-sm font-bold">downloads</span>
          </div>
          <PlayButton href={app.playUrl} />
        </Rise>

        <Rise mobile={mobile} delay={200}>
          <MoreDock items={app.more} size={mobile ? 40 : 56} ink={theme.ink} />
        </Rise>
      </div>

      {/* ---------- stage ---------- */}
      {mobile ? (
        <div className="relative flex h-[486px] shrink-0 justify-center">
          <div className="shrink-0 origin-top scale-90">
            <Mock />
          </div>
        </div>
      ) : (
        <div className="relative -my-3 flex min-h-0 items-center justify-center">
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
          <FitPhone>
  <Tilt>
    <Mock />
  </Tilt>
</FitPhone>
        </div>
      )}
    </article>
  );
}