import PhoneShell from "./PhoneShell";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const times = ["9:00", "10:00", "11:00", "12:00", "1:00"];
/* [row][col] -> [label, color] */
const blocks = {
  "0-0": ["Math", "#ffd84d"], "0-2": ["Bio", "#c6f432"], "0-4": ["Art", "#ff9b7a"],
  "1-1": ["Lab", "#8ad0ff"], "1-3": ["Math", "#ffd84d"],
  "2-0": ["PE", "#ff9b7a"], "2-2": ["Chem", "#8ad0ff"], "2-4": ["Bio", "#c6f432"],
  "3-1": ["Art", "#ff9b7a"], "3-3": ["Lab", "#8ad0ff"],
  "4-0": ["Read", "#c6f432"], "4-2": ["Math", "#ffd84d"], "4-4": ["PE", "#ff9b7a"],
};

export default function TableMock({ fixed }) {
  let n = 0;
  return (
    <PhoneShell fixed={fixed}>
      <div className="flex h-16 items-end bg-[#5b3fc4] px-4 pb-3 text-sm font-bold text-white">My Timetable</div>
      <div className="grid grid-cols-[34px_repeat(5,1fr)] text-[10px] font-semibold text-ink">
        <div className="h-7 border-b border-[#ddd5f5]" />
        {days.map((d) => (
          <div key={d} className="flex h-7 items-center justify-center border-b border-l border-[#ddd5f5] bg-[#efeaff]">
            {d}
          </div>
        ))}
        {times.map((t, r) => (
          <div key={t} className="contents">
            <div className="flex h-[78px] items-start justify-center pt-1 text-[9px] text-muted">{t}</div>
            {days.map((d, c) => {
              const b = blocks[`${r}-${c}`];
              const delay = (n += b ? 1 : 0) * 0.25;
              return (
                <div key={d} className="h-[78px] border-b border-l border-[#ddd5f5] p-[3px]">
                  {b && (
                    <div
                      className="flex h-full animate-pop items-center justify-center rounded-md text-[9px] font-bold"
                      style={{ background: b[1], animationDelay: `${delay}s` }}
                    >
                      {b[0]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </PhoneShell>
  );
}
