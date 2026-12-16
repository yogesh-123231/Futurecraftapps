import Image from "next/image";
import Link from "next/link";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  return (
    <header className="relative mx-auto flex max-w-[1280px] items-center justify-between px-8 py-7 max-[640px]:px-4 max-[640px]:py-4">
      <Link href="/" className="flex items-center gap-3 max-[640px]:gap-2" aria-label={siteConfig.name}>
        <Image
          src="/images/brand/logo.png"
          alt=""
          width={44}
          height={44}
          priority
          className="max-[640px]:h-9 max-[640px]:w-9"
        />
        <span className="text-[28px] leading-none tracking-tight text-[#4a4448] max-[640px]:text-[22px]">
          <span className="font-bold">Future</span>
          <span className="font-normal">Craft</span>
        </span>
      </Link>
      <nav className="flex gap-7 text-[15px] font-semibold max-[640px]:gap-5 max-[640px]:text-sm">
        {mainNav.map((item) => (
          <Link key={item.label} href={item.href} className={item.hideOnMobile ? "max-[640px]:hidden" : ""}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
