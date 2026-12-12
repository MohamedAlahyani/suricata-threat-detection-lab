import type { Metadata } from "next";
import { experiments } from "@/data/experiments";
import { ExperimentList } from "@/components/experiments/experiment-list";
import { PageTitle } from "@/components/documentation/elements";

export const metadata: Metadata = { title: "Implementation traceability" };

export default function ExperimentIndex() {
  return <article>
    <PageTitle title="Implementation traceability" lead="An appendix mapping the internal lab identifiers to authorship, methodology and evidence provenance." />
    <ExperimentList experiments={experiments} />
  </article>;
}
