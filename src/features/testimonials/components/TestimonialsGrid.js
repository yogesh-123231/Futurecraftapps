import { Reveal } from "@/components/motion";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../data/testimonials";

/** Plain stacked list: used on small screens where the scroll-stage doesn't fit. */
export default function TestimonialsGrid() {
  return (
    <div className="grid grid-cols-1 gap-6">
      {testimonials.map((item, i) => (
        <Reveal key={item.name} delay={i * 120}>
          <TestimonialCard item={item} />
        </Reveal>
      ))}
    </div>
  );
}
