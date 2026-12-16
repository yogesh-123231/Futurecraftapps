/** Always the same 260x540 design size. FitPhone / CSS scale it to the card. */
export default function PhoneShell({ className = "", children }) {
  return (
    <div
      className={`relative h-[540px] w-[260px] overflow-hidden rounded-[40px] border-[8px] border-ink bg-white shadow-[0_40px_80px_rgba(11,27,31,.35)] ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-ink" />
      {children}
    </div>
  );
}