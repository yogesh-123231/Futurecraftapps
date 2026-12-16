import { Reveal } from "@/components/motion";
import AppCard from "./AppCard";
import { apps } from "../data/apps";

export default function AppsGrid() {
  return (
    <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
      {apps.map((app, i) => (
        <Reveal key={app.slug} delay={i * 120}>
          <AppCard app={app} />
        </Reveal>
      ))}
    </div>
  );
}
