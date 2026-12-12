import type { Citation, Dataset, EvidenceItem, Experiment, LatencyMeasurement } from "@/types";

export function validateData(datasets: Dataset[], measurements: LatencyMeasurement[], experiments: Experiment[], evidence: EvidenceItem[], references: Citation[], citationIds: number[]) {
  const errors: string[] = [];
  const datasetIds = new Set(datasets.map(({ id }) => id));
  const slugs = new Set(experiments.map(({ slug }) => slug));
  const referenceIds = new Set(references.map(({ id }) => id));
  if (datasetIds.size !== datasets.length) errors.push("Duplicate scenario ID");
  if (slugs.size !== experiments.length) errors.push("Duplicate experiment slug");
  if (referenceIds.size !== references.length) errors.push("Duplicate reference ID");
  if (new Set(evidence.map(({ id }) => id)).size !== evidence.length) errors.push("Duplicate evidence ID");
  for (const id of citationIds) if (!referenceIds.has(id)) errors.push("Missing reference " + id);
  for (const item of evidence) if (!slugs.has(item.experiment)) errors.push("Missing experiment for " + item.id);
  for (const dataset of datasets) {
    for (const [mode, result] of Object.entries(dataset.modes)) {
      for (const rate of [result.legitimate, result.detected, result.successful, result.prevented]) {
        if (rate && (!Number.isInteger(rate.count) || !Number.isInteger(rate.total) || rate.total <= 0 ||
          rate.count < 0 || rate.count > rate.total)) errors.push("Invalid rate in " + dataset.id + "/" + mode);
      }
      for (const rate of [result.successful, result.prevented]) {
        if (rate && rate.total !== result.detected.total) errors.push("Mismatched marker denominator in " + dataset.id + "/" + mode);
      }
      if (result.prevented && result.prevented.count > result.detected.count) errors.push("Prevention exceeds detection in " + dataset.id + "/" + mode);
      if (result.meanMs !== null && (!Number.isFinite(result.meanMs) || result.meanMs < 0)) errors.push("Invalid mean in " + dataset.id + "/" + mode);
    }
  }
  for (const measurement of measurements) {
    if (!datasetIds.has(measurement.scenarioId) || !Number.isFinite(measurement.ms) || measurement.ms < 0) {
      errors.push("Invalid latency in " + measurement.scenarioId);
    }
  }
  return errors;
}
