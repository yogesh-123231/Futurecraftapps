import { Icon } from "@/components/ui";

export default function AppCard({ app }) {
  const { theme } = app;
  return (
    <article
      className="relative min-h-[360px] overflow-hidden rounded-[28px] p-9 transition duration-300 hover:-translate-y-2.5 hover:shadow-[0_30px_60px_rgba(11,27,31,.25)]"
      style={{ background: theme.bg }}
    >
      <div
        aria-hidden="true"
        className="absolute -right-2.5 -top-[30px] font-display text-[190px] text-ink/[.07]"
      >
        {app.letter}
      </div>
      <div
        className="flex h-16 w-16 items-center justify-center rounded-[18px]"
        style={{ background: theme.accent }}
      >
        <Icon name={app.icon} size={34} color="#fff" />
      </div>
      <h3 className="mb-2 mt-7 text-[30px] font-bold leading-tight" style={{ color: theme.ink }}>
        {app.name}
      </h3>
      <p className="mb-6 leading-[1.55]" style={{ color: theme.ink }}>
        {app.description}
      </p>
      <div
        className="inline-block rounded-full px-4 py-2 text-sm font-bold text-white"
        style={{ background: theme.ink }}
      >
        {app.downloadsLabel} downloads
      </div>
    </article>
  );
}
