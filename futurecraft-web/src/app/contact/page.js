import { Navbar } from "@/components/layout";
import { ContactSection } from "@/features/contact";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <div className="bg-lilac"><Navbar /></div>
      <ContactSection />
    </>
  );
}
