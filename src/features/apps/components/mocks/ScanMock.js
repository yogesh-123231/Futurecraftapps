import PhoneShell from "./PhoneShell";

const codes = ["03627451", "012345678912", "768607520510", "012345678905", "501234567800"];
const corner = "absolute h-5 w-5 border-white";

export default function ScanMock({ fixed }) {
  return (
    <PhoneShell fixed={fixed}>
      <div className="flex h-16 items-end bg-[#d23b3b] px-4 pb-3 text-sm font-bold text-white">Inventory Barcodes</div>
      <div className="relative mx-4 mt-4 h-[190px] overflow-hidden rounded-2xl bg-[#14181a]">
        <span className={`${corner} left-3 top-3 border-l-2 border-t-2`} />
        <span className={`${corner} right-3 top-3 border-r-2 border-t-2`} />
        <span className={`${corner} bottom-3 left-3 border-b-2 border-l-2`} />
        <span className={`${corner} bottom-3 right-3 border-b-2 border-r-2`} />
        <div className="absolute inset-x-10 top-1/2 h-14 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#fff_0_3px,transparent_3px_6px,#fff_6px_7px,transparent_7px_11px)] opacity-80" />
        <div className="absolute inset-x-3 h-0.5 animate-scan bg-[#ff4d4d] shadow-[0_0_14px_3px_#ff4d4d]" />
      </div>
      <div className="mx-4 mt-3 flex justify-between text-[11px] font-semibold text-ink">
        <span>Scans <b className="text-base">23</b></span>
        <span>Quantity <b className="text-base">129</b></span>
      </div>
      <div className="mx-4 mt-2 flex flex-col text-[11px] text-ink">
        {codes.map((c, i) => (
          <div
            key={c}
            className="flex animate-row justify-between border-b border-[#f0d4d0] py-1.5"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            <span>{c}</span>
            <span className="font-bold text-[#d23b3b]">{10 + i * 3}</span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-4 rounded-full bg-[#d23b3b] py-2.5 text-center text-xs font-bold text-white">
        Scan continuously
      </div>
    </PhoneShell>
  );
}
