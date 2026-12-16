import PhoneShell from "./PhoneShell";

const skus = ["0769504", "0360029", "9332851", "5012346", "0551140", "5012347", "5012348", "0123456", "0123457", "5012345"];
const qty = ["100", "200", "150", "95", "500", "300", "200", "100", "360", "800"];
const swatch = ["#ff9b7a", "#c6f432", "#8ad0ff", "#ffd84d", "#d6c9ff"];

export default function ExcelMock({ fixed }) {
  return (
    <PhoneShell fixed={fixed}>
      <div className="flex h-16 items-end bg-[#1f8a4c] px-4 pb-3 text-sm font-bold text-white">Inventory</div>
      <div className="grid grid-cols-[1.6fr_1fr_1fr] text-[11px] font-semibold text-ink">
        {["Product Sku", "Quantity", "Product"].map((h) => (
          <div key={h} className="flex h-8 items-center border-b border-r border-[#b7dcc3] bg-[#d9f2e1] px-2 font-bold">
            {h}
          </div>
        ))}
        {skus.map((s, r) => (
          <div key={s + r} className="contents">
            {[s, qty[r]].map((v, c) => (
              <div
                key={c}
                className="flex h-8 animate-row items-center border-b border-r border-[#e2efe6] px-2"
                style={{ animationDelay: `${r * 0.18}s` }}
              >
                {v}
              </div>
            ))}
            <div
              className="flex h-8 animate-row items-center border-b border-[#e2efe6] px-2"
              style={{ animationDelay: `${r * 0.18}s` }}
            >
              <span className="h-5 w-5 rounded" style={{ background: swatch[r % swatch.length] }} />
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute left-[108px] top-[160px] h-8 w-[68px] animate-pop border-2 border-[#1f8a4c] bg-[#1f8a4c]/10" />
    </PhoneShell>
  );
}
