import AppLogo from "./AppLogo";

/** Row of app icons: lifts and shows a name tooltip on hover. Lives in the text column, on its own row. */
export default function MoreDock({ items, size = 56, ink }) {
  if (!items?.length) return null;
  return (
    <div className="mt-7 max-[900px]:mt-3">
      <div className="mb-3 text-xs font-bold uppercase tracking-[2px] max-[900px]:mb-2">More from the studio</div>
      <ul className="m-0 flex list-none flex-wrap gap-4 p-0 max-[900px]:gap-3">
        {items.map((m) => (
          <li key={m.name} className="group relative">
            <a
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={m.name}
              className="block transition duration-300 hover:-translate-y-2 hover:scale-110"
            >
              <AppLogo src={m.logo} name={m.name} size={size} />
            </a>
            <span
              className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 max-[900px]:hidden"
              style={{ background: ink }}
            >
              {m.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}