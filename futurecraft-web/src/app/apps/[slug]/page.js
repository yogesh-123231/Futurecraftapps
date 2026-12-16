import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout";
import { Section } from "@/components/ui";
import { AppCard, apps, getAppBySlug } from "@/features/apps";

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  return { title: app ? app.name : "App" };
}

export default async function AppDetailPage({ params }) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();
  return (
    <>
      <div className="bg-lilac"><Navbar /></div>
      <Section innerClassName="max-w-[520px]">
        <AppCard app={app} />
      </Section>
    </>
  );
}
