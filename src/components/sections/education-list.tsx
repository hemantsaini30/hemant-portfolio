import { NumberedList } from "@/components/sections/numbered-list";
import { portfolio } from "@/data/portfolio";

/** The numbered list under the education intro. */
export function EducationList() {
  const entries = portfolio.education.map(({ degree, institute, years, score }) => ({
    title: degree,
    detail: [institute, years, score].filter(Boolean).join(", "),
  }));
  return <NumberedList entries={entries} />;
}
