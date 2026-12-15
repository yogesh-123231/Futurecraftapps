import { apps } from "../data/apps";
import AppPanel from "./AppPanel";

/** Panels are direct children of one container so they stack as you scroll (position: sticky). */
export default function AppsStack() {
  return (
    <div className="relative flex flex-col gap-10 pb-6">
      {apps.map((app, i) => (
        <AppPanel key={app.slug} app={app} index={i} total={apps.length} />
      ))}
    </div>
  );
}
