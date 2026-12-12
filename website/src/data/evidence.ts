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
    id: "mouad-eve-normalization", author: mouad, lab: "LAB-24", experiment: "eve-analysis",
    filename: "ids-eve.json, ips-eve.json and corresponding normalized JSONL files", type: "EVE normalization",
    description: "Raw and normalized files contain 40 IDS records and 25 IPS records, respectively. Common event fields match in order. Each mode contains one alert.",
    status: "Artifact-verified", date: "2026-12-11", publicPath: null, section: "/evidence/#normalization",
  },
];
