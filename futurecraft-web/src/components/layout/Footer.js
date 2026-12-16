import { siteConfig } from "@/config/site";

/** Fixed ~88px tall on desktop so the contact section + footer fill exactly one screen. */
export default function Footer() {
  const link = "font-semibold text-white underline underline-offset-4";
  return (
    <footer className="bg-ink px-8 text-sm text-[#c9d2d4] max-[900px]:px-5">
      <div className="mx-auto flex min-h-[88px] w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/[.18] py-4 max-[700px]:justify-center max-[700px]:text-center">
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
