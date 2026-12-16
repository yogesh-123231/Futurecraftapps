import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout";
import { Sparkle } from "@/components/ui";
import { getLegalDoc } from "../data/legal.content";

const container = "mx-auto max-w-[1280px] px-8 max-[640px]:px-4";

export default function LegalPage({ id }) {
  const doc = getLegalDoc(id);
  if (!doc) notFound();
  return (
    <>
      <div className="relative bg-lilac bg-[radial-gradient(#b8a8ee_1.5px,transparent_1.5px)] bg-[length:26px_26px]">
        <Sparkle size={30} color="#5b3fc4" className="right-[12%] top-[40%]" />
        <Navbar />
        <div className={`${container} pb-[70px] pt-10`}>
          <div className="text-[13px] font-bold tracking-[3px]">{doc.app.toUpperCase()}</div>
          <h1 className="m-0 mt-3 font-display text-[clamp(56px,9vw,130px)] font-normal leading-none text-teal">
            {doc.title.toUpperCase()}
          </h1>
        </div>
      </div>
      <section className={`${container} bg-white py-[90px]`}>
        <div className="max-w-[820px] break-words">
          {doc.sections.map((s) => (
            <div key={s.heading} className="mb-10">
              <h2 className="m-0 mb-3 text-2xl font-bold">{s.heading}</h2>
              <p className="m-0 whitespace-pre-line leading-[1.7] text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
