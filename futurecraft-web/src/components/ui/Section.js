/** Full-bleed coloured band with a centred max-width container. */
export default function Section({ id, className = "", innerClassName = "", children }) {
  return (
    <section id={id} className={`px-8 py-[110px] max-[900px]:px-4 max-[900px]:py-16 ${className}`}>
      <div className={`mx-auto max-w-[1280px] ${innerClassName}`}>{children}</div>
    </section>
  );
}
