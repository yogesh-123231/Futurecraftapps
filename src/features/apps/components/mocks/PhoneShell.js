/** `fixed` = always 520px tall (mobile slides). Otherwise it shrinks on short desktop screens. */
export default function PhoneShell({ fixed = false, className = "", children }) {
  const h = fixed ? "h-[520px]" : "h-[min(520px,calc(100svh-290px))] min-h-[380px]";
  return (
    <div
      className={`relative ${h} w-[260px] overflow-hidden rounded-[40px] border-[8px] border-ink bg-white shadow-[0_40px_80px_rgba(11,27,31,.35)] ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-ink" />
      {children}
    </div>
  );
}
