import { NumberedList } from "@/components/sections/numbered-list";
import { portfolio } from "@/data/portfolio";

/** The numbered list under the projects intro. */
export function ProjectList() {
  return <NumberedList entries={portfolio.projects.map(({ name, summary }) => ({ title: name, detail: summary }))} />;
}
