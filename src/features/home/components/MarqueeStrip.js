import { Marquee } from "@/components/motion";
import { marqueeItems } from "../data/home.content";

export default function MarqueeStrip() {
  return <Marquee items={marqueeItems} className="bg-lime py-[22px]" />;
}
