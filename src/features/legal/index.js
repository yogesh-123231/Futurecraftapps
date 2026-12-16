import { getLegalDoc } from "./data/legal.content";

export { default as LegalPage } from "./components/LegalPage";
export { legalDocs, getLegalDoc } from "./data/legal.content";

export function getLegalMetadata(id) {
  const doc = getLegalDoc(id);
  return { title: doc ? `${doc.app} ${doc.title}` : "Legal" };
}
