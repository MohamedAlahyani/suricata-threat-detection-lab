import { experiments } from "./experiments";
import { mohamed } from "./environments";
import type { EvidenceItem } from "@/types";

export const evidence: EvidenceItem[] = [
  ...experiments.map((experiment): EvidenceItem => ({
    id: experiment.slug + "-source", author: experiment.author, lab: experiment.lab,
    experiment: experiment.slug, filename: null, type: "Original experiment artifacts",
    description: "Source material pending for " + experiment.title.toLowerCase() + ".",
    status: "Pending evidence", date: experiment.slug === "ids-vs-ips" ? "2026-12-11" : null,
    publicPath: null, section: "/experiments/" + experiment.slug + "/",
  })),
  {
    id: "lab27-latency-transcription", author: mohamed, lab: "LAB-27", experiment: "ids-vs-ips",
    filename: null, type: "Latency transcription", description: "Five IPS timing values transcribed in conversation.",
    status: "Previously recorded", date: "2026-12-11", publicPath: null, section: "/results/#latency",
  },
  {
    id: "lab26-prototype", author: mohamed, lab: "LAB-26", experiment: "eve-analysis",
    filename: null, type: "Dashboard prototype", description: "Tunnel reachability recorded. Live data integration and filter accuracy unvalidated.",
    status: "Unfinished", date: null, publicPath: null, section: "/experiments/eve-analysis/",
  },
];
