export default function TestimonialCard({ item, className = "" }) {
  return (
    <figure className={`m-0 rounded-3xl p-5 text-ink ${className}`} style={{ background: item.bg }}>
      <div className="flex items-center gap-3">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-xl font-bold"
          style={{ background: item.tone }}
          aria-hidden="true"
        >
          {item.initial}
        </div>
        <div className="flex items-center gap-[2px]" role="img" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#f5a623" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
      </div>
      <blockquote className="m-0 mt-8 text-[13.5px] leading-[1.65]">&ldquo;{item.quote}&rdquo;</blockquote>
      <figcaption className="mt-4 text-xs text-muted">{item.name}{item.source ? ` · ${item.source}` : ""}</figcaption>
    </figure>
  );
}
