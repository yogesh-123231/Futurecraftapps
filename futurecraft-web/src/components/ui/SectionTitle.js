export default function SectionTitle({ children, className = "" }) {
  return (
    <h2 className={`m-0 mb-12 font-display font-normal leading-none ${className}`}>{children}</h2>
  );
}
