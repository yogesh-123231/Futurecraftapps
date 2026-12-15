/** Infinite horizontal ticker. Items are rendered twice for a seamless loop. */
export default function Marquee({ items, className = "" }) {
  const loop = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="inline-flex w-max animate-mq gap-12 font-display text-[34px] tracking-[1px]">
        {loop.map((text, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </div>
  );
}
