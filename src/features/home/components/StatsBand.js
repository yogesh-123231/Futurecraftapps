import { Sparkle } from "@/components/ui";
import { stats } from "../data/home.content";

export default function StatsBand() {
  return (
    <section className="relative bg-teal px-8 py-[90px] text-center text-white">
      <Sparkle size={40} color="#c6f432" className="left-[10%] top-[60px]" />
      <Sparkle size={26} color="#ffd84d" className="bottom-[60px] right-[12%]" />
      <div className="font-display text-[clamp(80px,14vw,200px)] leading-none text-lime">{stats.value}</div>
      <div className="mt-2 text-xl">{stats.label}</div>
    </section>
  );
}
