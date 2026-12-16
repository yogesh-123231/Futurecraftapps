import { Marquee } from "@/components/motion";
import { marqueeRows } from "../data/home.content";

export default function MarqueeStrip() {
  return (
    <div>
      <Marquee items={marqueeRows[0]} duration={45} className="bg-lime py-[18px] text-ink max-[640px]:py-3" />
      <Marquee items={marqueeRows[1]} reverse duration={55} className="bg-ink py-[18px] text-lime max-[640px]:py-3" />
    </div>
  );
}
