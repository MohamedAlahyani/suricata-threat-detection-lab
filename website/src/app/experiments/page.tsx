import type { Metadata } from "next";
import { experiments } from "@/data/experiments";
import { ExperimentList } from "@/components/experiments/experiment-list";
import { PageTitle } from "@/components/documentation/elements";

export const metadata: Metadata = { title: "Experiment index" };

export default function ExperimentIndex() {
  return <article>
    <PageTitle title="Experiment index" lead="Browse the documented detection, prevention, recovery and analysis work. Each record identifies its author and evidence status." />
    <ExperimentList experiments={experiments} />
  </article>;
}
