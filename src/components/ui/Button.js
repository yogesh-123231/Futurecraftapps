import Link from "next/link";

const variants = {
  dark: "bg-ink text-white",
  lime: "bg-lime text-ink",
};

export default function Button({ href, variant = "dark", className = "", children, ...rest }) {
  const base =
    "inline-block rounded-full px-[34px] py-4 font-bold transition-transform duration-200 hover:scale-105";
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href?.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
