import { Navbar } from "@/components/layout";
import { Button, Icon, Sparkle } from "@/components/ui";
import { hero } from "../data/home.content";

const word = "font-display text-[clamp(96px,19vw,280px)] leading-none";
const rise = "animate-up";

export default function Hero() {
  return (
    <section className="relative bg-lilac bg-[radial-gradient(#b8a8ee_1.5px,transparent_1.5px)] bg-[length:26px_26px]">
      <Sparkle size={34} color="#5b3fc4" className="left-[12%] top-[160px]" />
      <Sparkle size={22} color="#0f4c57" className="right-[10%] top-[120px]" />
      <Sparkle size={28} color="#5b3fc4" className="right-[18%] top-[560px]" />

      <Navbar />

      <div className="relative h-[720px] max-[900px]:h-[650px]">
        {/* IDEAS / APPS sit BEHIND the phone (z-[1] vs the phone's z-[2]) */}
        <div className={`absolute left-[3%] top-5 z-[1] text-teal max-[900px]:top-3 ${word} ${rise}`}>
          {hero.titleTop}
        </div>
        <div
          className={`absolute right-[3%] top-[250px] z-[1] text-ink max-[900px]:right-[4%] max-[900px]:top-[500px] ${word} ${rise} [animation-delay:.2s]`}
        >
          {hero.titleBottom}
        </div>

        <p className={`absolute left-[4%] top-[330px] m-0 max-w-[250px] text-lg font-semibold leading-normal max-[900px]:hidden ${rise} [animation-delay:.4s]`}>
          {hero.sideNote}
        </p>
        <div className={`absolute right-[4%] top-[60px] text-right max-[900px]:hidden ${rise} [animation-delay:.4s]`}>
          <div className="font-display text-[64px] leading-none">{hero.stat.value}</div>
          <div className="font-semibold">{hero.stat.label}</div>
        </div>

        {hero.chips.map((chip) => (
          <div
            key={chip.label}
            className={`absolute z-[3] flex animate-bob items-center gap-2.5 rounded-[20px] bg-white px-[18px] py-3 font-bold shadow-[0_14px_30px_rgba(11,27,31,.18)] max-[900px]:px-3 max-[900px]:py-2 max-[900px]:text-sm ${chip.className}`}
            style={{ animationDelay: `${chip.delay}s` }}
          >
            <Icon name={chip.icon} size={24} color="#0f4c57" />
            {chip.label}
          </div>
        ))}

        <div className="absolute left-1/2 top-[60px] z-[2] box-border h-[620px] w-[300px] animate-fl overflow-hidden rounded-[46px] border-[10px] border-ink bg-[linear-gradient(180deg,#0b3a44,#2a8a94)] shadow-[0_40px_80px_rgba(11,27,31,.35)] max-[900px]:top-[120px] max-[900px]:h-[470px] max-[900px]:w-[230px]">
          <div className="mx-auto my-3 h-[22px] w-[90px] rounded-full bg-ink" />
          <div className="px-[22px] py-[18px] text-[13px] font-semibold text-white">{hero.phone.handle}</div>
          <div className="px-[22px] font-display text-[74px] leading-[.95] text-[#f4f7f7]">
            {hero.phone.headline[0]}
            <br />
            {hero.phone.headline[1]}
          </div>
          <div className="m-[22px] flex flex-col gap-2">
            <div className="h-[34px] rounded-lg bg-lime" />
            <div className="h-[34px] rounded-lg bg-white/85" />
            <div className="h-[34px] rounded-lg bg-white/55" />
            <div className="h-[34px] rounded-lg bg-white/30" />
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[620px] px-8 pb-[90px] text-center max-[900px]:px-6 max-[900px]:pb-14">
        <p className={`m-0 mb-7 text-[19px] leading-[1.55] text-[#2a2150] max-[640px]:text-[17px] ${rise} [animation-delay:.4s]`}>
          {hero.intro}
        </p>
        <Button href={hero.cta.href}>{hero.cta.label}</Button>
      </div>
    </section>
  );
}