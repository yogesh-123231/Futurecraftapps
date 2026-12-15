import { siteConfig } from "@/config/site";

export default function Footer() {
  const link = "font-semibold text-white underline underline-offset-4";
  return (
    <footer className="bg-ink px-8 pb-8 text-sm text-[#c9d2d4]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 border-t border-white/[.18] pt-7">
        <span>
          Find our apps on{" "}
          <a href={siteConfig.playStoreUrl} target="_blank" rel="noopener noreferrer" className={link}>
            Google Play
          </a>
        </span>
        <span>© {siteConfig.year} Future Craft Apps</span>
        <span>
          Mail us:{" "}
          <a href={siteConfig.feedbackMailto} className={link}>
            {siteConfig.email}
          </a>
        </span>
      </div>
    </footer>
  );
}
