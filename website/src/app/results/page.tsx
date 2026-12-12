import type { Metadata } from "next";
import { Results } from "@/components/charts/results";
import { PageTitle } from "@/components/documentation/elements";
import { Contents } from "@/components/layout/chrome";

export const metadata: Metadata = { title: "Results" };

export default function ResultsPage() {
  return <div className="article-grid"><article>
    <PageTitle title="Results" lead="Compare matched IDS and IPS outcomes, review the separate consolidated report and inspect the available timing transcription." />
    <Results />
  </article><Contents sections={[
    { id: "outcomes", title: "Traffic outcomes" }, { id: "formulas", title: "Denominators and interpretation" },
    { id: "latency", title: "Latency transcription" }, { id: "operations", title: "Operational findings" },
  ]} /></div>;
}
