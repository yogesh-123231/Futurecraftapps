import { apps } from "../data/apps";
import AppPanel from "./AppPanel";

export default function AppsList() {
  return (
    <div className="hidden auto-rows-fr grid-cols-1 gap-6 max-[900px]:grid">
      {apps.map((app, i) => (
        <AppPanel key={app.slug} app={app} index={i} total={apps.length} mobile />
      ))}
    </div>
  );
}
