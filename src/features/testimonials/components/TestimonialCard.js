import { testimonialCopy } from "../data/testimonials";

export default function TestimonialCard({ item, mobile = false }) {
  const avatar = (
    <div
      className={`flex shrink-0 items-center justify-center text-xl font-bold ${mobile ? "h-12 w-12 rounded-full" : "h-14 w-14 rounded-xl"}`}
      style={{ background: item.tone }}
      aria-hidden="true"
    >
      {item.initial}
    </div>
  );
  const stars = (
    <div className="flex items-center gap-[2px]" role="img" aria-label={testimonialCopy.stars}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill={mobile ? "var(--color-teal)" : "#f5a623"} aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );

  if (mobile) {
    return (
      <figure className="m-0 flex w-[min(80vw,360px)] flex-col">
        <div className="relative flex flex-1 flex-col justify-between gap-6 rounded-2xl rounded-bl-none bg-white p-5 shadow-lg after:absolute after:left-0 after:top-full after:border-r-[22px] after:border-t-[18px] after:border-r-transparent after:border-t-white">
          <blockquote className="m-0 text-sm leading-relaxed">{item.quote}</blockquote>
          {stars}
        </div>
        <figcaption className="mt-5 flex items-center gap-3 pl-5 text-sm font-bold">
          {avatar}
          <span>
            {item.name}
            {item.source && <span className="block text-xs font-normal text-muted">{item.source}</span>}
          </span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="m-0 rounded-3xl p-5 text-ink shadow-[0_20px_50px_rgba(11,27,31,.12)]" style={{ background: item.bg }}>
      <div className="flex items-center gap-3">
        {avatar}
        {stars}
      </div>
      <blockquote className="m-0 mt-8 text-[13.5px] leading-[1.65]">&ldquo;{item.quote}&rdquo;</blockquote>
      <figcaption className="mt-4 text-xs text-muted">{item.name}{item.source ? ` · ${item.source}` : ""}</figcaption>
    </figure>
  );
}
