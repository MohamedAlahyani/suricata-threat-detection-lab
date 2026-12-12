import http from "@/data/metrics/http.json";
import type { Dataset, LatencyMeasurement, Rate } from "@/types";

export const datasets = http.datasets as Dataset[];
export const latencies = http.latencies as LatencyMeasurement[];
export const matched = datasets[0];

export const rateMetrics = [
  { key: "legitimate", label: "Legitimate HTTP success" },
  { key: "detected", label: "Marker requests detected" },
  { key: "successful", label: "Marker requests successful" },
  { key: "prevented", label: "Marker requests prevented" },
] as const;

export function percent(rate: Rate) {
  return rate.total > 0 ? (rate.count / rate.total) * 100 : null;
}

export function fraction(rate: Rate | null) {
  return rate ? rate.count + "/" + rate.total : "Unavailable";
}

export function mean(values: number[]) {
  return values.length ? values.reduce((total, sample) => total + sample, 0) / values.length : null;
}

export function latencyDifference(dataset: Dataset) {
  const { IDS, IPS } = dataset.modes;
  return IDS.meanMs === null || IPS.meanMs === null ? null : IPS.meanMs - IDS.meanMs;
}
