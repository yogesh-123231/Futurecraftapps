export default function TestimonialCard({ item, className = "" }) {
  return (
    <figure className={`m-0 rounded-3xl bg-[#eceef4] p-5 text-ink ${className}`}>
      <div
        className="flex h-14 w-14 items-center justify-center rounded-xl text-xl font-bold"
        style={{ background: item.tone }}
        aria-hidden="true"
      >
        {item.initial}
      </div>
      <blockquote className="m-0 mt-8 text-[13.5px] leading-[1.65]">&ldquo;{item.quote}&rdquo;</blockquote>
      <figcaption className="mt-4 text-xs text-muted">{item.name}{item.source ? ` · ${item.source}` : ""}</figcaption>
    </figure>
  );
}
