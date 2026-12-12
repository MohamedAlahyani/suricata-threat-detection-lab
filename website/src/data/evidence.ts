import { mohamed, mouad } from "./environments";
import type { EvidenceItem } from "@/types";

export const evidence: EvidenceItem[] = [
  {
    id: "lab27-client-results", author: mohamed, lab: "LAB-27", experiment: "ids-vs-ips",
    filename: "ids-results.txt and ips-results.txt", type: "Matched client results",
    description: "Five legitimate timings per mode and three marker outcomes per mode.",
    status: "Artifact-verified", date: "2026-12-11", publicPath: null, section: "/results/#latency",
  },
  {
    id: "lab27-correlation", author: mohamed, lab: "LAB-27", experiment: "ids-vs-ips",
    filename: "lab27-alerts.jsonl and lab27-server-results.txt", type: "Alert and server correlation",
    description: "The six marker alerts and server receipts corroborate the client outcomes.",
    status: "Artifact-verified", date: "2026-12-11", publicPath: null, section: "/evidence/#eve",
  },
  {
    id: "marker-rules", author: mohamed, lab: "LAB-12", experiment: "custom-signatures",
    filename: "lab12.rules and allowed-alerts.jsonl", type: "Local detection signature",
    description: "The rule excerpt matches the supplied rule file. The reviewed alert export contains two LAB-12 marker alerts.",
    status: "Artifact-verified", date: null, publicPath: null, section: "/technology/#signature",
  },
  {
    id: "marker-prevention", author: mohamed, lab: "LAB-20", experiment: "http-prevention",
    filename: "lab15.rules and blocked-alerts.jsonl", type: "Local drop signature and alert export",
    description: "The supplied rule and blocked alerts support enforcement of the harmless marker.",
    status: "Artifact-verified", date: null, publicPath: null, section: "/evidence/#excerpts",
  },
  {
    id: "mohamed-policy", author: mohamed, lab: "LAB-23", experiment: "recovery",
    filename: "live-ruleset.nft and service state exports", type: "Firewall and service snapshots",
    description: "Both HTTP directions use queue bypass. The service snapshots record two enabled and two active entries. A complete stopped-listener test is pending.",
    status: "Artifact-verified", date: null, publicPath: null, section: "/experiments/recovery/",
  },
  {
    id: "mouad-startup-validation", author: mouad, lab: "LAB-10", experiment: "supplementary-recovery",
    filename: "evidence/lab10/validation.txt", type: "Earlier IDS configuration validation",
    description: "Suricata 8.0.3 loaded 53,593 rules with zero failures during configuration validation. The record is from LAB-10.",
    status: "Artifact-verified", date: null, publicPath: null, section: "/experiments/supplementary-recovery/",
  },
  {
    id: "mouad-scan-detection", author: mouad, lab: "LAB-13", experiment: "scan-detection",
    filename: "evidence/lab13/alert-table.tsv and three EVE exports", type: "Labeled detection baseline",
    description: "Reviewed alert counts were one and four in the scan captures and zero in the benign control.",
    status: "Artifact-verified", date: "2026-12-05", publicPath: null, section: "/experiments/scan-detection/",
  },
  {
    id: "mouad-ssh-correlation", author: mouad, lab: "LAB-14", experiment: "ssh-correlation",
    filename: "evidence/lab14/analysis.md, results/eve.json and ssh-auth-final.log", type: "Original SSH correlation",
    description: "The original EVE export contains SID 1000141. The host correlation is documented separately from the reported single-threaded replay outcome.",
    status: "Artifact-verified", date: "2026-12-05", publicPath: null, section: "/experiments/ssh-correlation/",
  },
  {
    id: "mouad-tuning", author: mouad, lab: "LAB-17", experiment: "rule-tuning",
    filename: "evidence/lab17/comparison.tsv, labels.tsv, metrics.tsv and eight EVE exports", type: "Paired rule-tuning comparison",
    description: "Recounted all eight replay outputs and verified the scenario-level precision and false-positive rates.",
    status: "Artifact-verified", date: null, publicPath: null, section: "/results/#validation",
  },
  {
    id: "mouad-selective-prevention", author: mouad, lab: "LAB-21", experiment: "scan-prevention",
    filename: "Mouad VM IDS and IPS EVE exports", type: "Selective probe decisions and controls",
    description: "SID 1000211 was allowed in IDS and blocked in IPS. Each mode also recorded a separate HTTP 200 response and bidirectional SSH traffic.",
    status: "Artifact-verified", date: "2026-12-11", publicPath: null, section: "/experiments/scan-prevention/",
  },
  {
    id: "mouad-eve-normalization", author: mouad, lab: "LAB-24", experiment: "eve-analysis",
    filename: "ids-eve.json, ips-eve.json and corresponding normalized JSONL files", type: "EVE normalization",
    description: "Raw and normalized files contain 40 IDS records and 25 IPS records, respectively. Common event fields match in order. Each mode contains one alert.",
    status: "Artifact-verified", date: "2026-12-11", publicPath: null, section: "/evidence/#normalization",
  },
  {
    id: "mouad-metrics-reproducibility", author: mouad, lab: "LAB-25", experiment: "security-metrics",
    filename: "evidence/lab25/experiments.csv, metrics reports, scripts and tests", type: "Reproducible metrics and tests",
    description: "Recomputed the committed reports from the archived inputs and reran all 14 offline parser and metrics tests successfully.",
    status: "Artifact-verified", date: null, publicPath: null, section: "/results/#validation",
  },
];
