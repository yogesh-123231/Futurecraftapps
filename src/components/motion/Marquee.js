/**
 * Seamless infinite ticker. The item list is rendered in two identical groups and the track
 * moves by exactly -50%, so the loop never shows a gap (as long as one group is wider than the screen).
 */
export default function Marquee({ items, reverse = false, duration = 40, className = "" }) {
  const group = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((text, i) => (
        <span key={i} className="flex items-center">
          {text}
          <span className="px-6 text-[.6em] max-[640px]:px-4">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className="flex w-max animate-mq font-display text-[34px] tracking-[1px] max-[640px]:text-[24px]"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
