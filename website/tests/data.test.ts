import assert from "node:assert/strict";
import { test } from "node:test";
import { report } from "@/content/report";
import { evidence } from "@/data/evidence";
import { experiments } from "@/data/experiments";
import { references } from "@/data/references";
import { reviewedEve } from "@/data/reviewed-eve";
import { parserReview, scanEvidence, tuning } from "@/data/reviewed-findings";
import { filterEve, parseEve } from "@/lib/evidence";
import { datasets, fraction, latencies, latencyDifference, matched, mean, percent } from "@/lib/metrics";
import { searchEntries } from "@/lib/search";
import { simulate } from "@/lib/simulation";
import { validateData } from "@/lib/validation";

const citationIds = [...Object.values(report).flatMap(({ sections }) => sections.flatMap(({ cites }) => cites ?? [])), 2, 4, 8, 9, 10, 11, 12, 15];

test("all academic data validates", () => {
  assert.deepEqual(validateData(datasets, latencies, experiments, evidence, references, citationIds), []);
});

test("experiment lab assignments and evidence provenance reflect the corrected academic record", () => {
  const labsBySlug = Object.fromEntries(experiments.map(({ slug, lab }) => [slug, lab]));
  assert.deepEqual(labsBySlug, {
    "custom-signatures": "LAB-12", "scan-detection": "LAB-13", "ssh-correlation": "LAB-14",
    "http-detection": "LAB-15", "rule-management": "LAB-16",
    "rule-tuning": "LAB-17", "http-prevention": "LAB-20", "scan-prevention": "LAB-21",
    "service-availability": "LAB-22", recovery: "LAB-23", "pcap-replay": "LAB-24",
    "eve-analysis": "LAB-24", "security-metrics": "LAB-25", dashboard: "LAB-26", "ids-vs-ips": "LAB-27",
    "supplementary-recovery": "LAB-29",
  });
  assert.equal(experiments.find(({ slug }) => slug === "ids-vs-ips")?.author, "Shared");
  assert.equal(experiments.find(({ slug }) => slug === "dashboard")?.completion, "Prototype — partially implemented");
  const detection = experiments.find(({ slug }) => slug === "http-detection");
  assert.equal(detection?.completion, "Completed");
  assert.equal(detection?.evidenceBasis, "Results documented");
  assert(evidence.every(({ filename, status }) => filename && status === "Artifact-verified"));
});

test("reviewed Mouad outcomes retain replay, parser and pooled-result provenance", () => {
  for (const phase of ["baseline", "tuned"] as const) {
    const { precision, falsePositiveRate, truePositive, falsePositive, trueNegative, falseNegative, alerts } = tuning[phase];
    assert.equal(truePositive + falsePositive + trueNegative + falseNegative, tuning.casesPerPhase);
    assert.equal(Number((truePositive / (truePositive + falsePositive) * 100).toFixed(2)), precision);
    assert.equal(falsePositive / (falsePositive + trueNegative) * 100, falsePositiveRate);
    assert.equal(tuning.comparison.reduce((sum, item) => sum + item[phase], 0), alerts);
  }
  assert.equal(tuning.comparison.length * 2, tuning.replayChecks);
  assert.equal(parserReview.tests.parser + parserReview.tests.metrics, parserReview.tests.total);
  assert.deepEqual([scanEvidence.sid, scanEvidence.idsDecision, scanEvidence.ipsDecision], [1000211, "Allowed", "Blocked"]);
  assert.equal(datasets[1].author, "Shared");
  assert.equal(datasets[1].status, "Team-reported");
});
test("validation catches duplicates, impossible rates, missing mappings, and invalid latencies", () => {
  const damaged = structuredClone(matched);
  damaged.modes.IPS.prevented = { count: 4, total: 0 };
  const errors = validateData(
    [damaged, damaged], [{ ...latencies[0], ms: -5 }], [experiments[0], experiments[0]],
    [evidence[0], evidence[0], { ...evidence[1], experiment: "unknown" }], [references[0], references[0]], [999],
  );
  for (const fragment of ["Duplicate scenario", "Duplicate experiment", "Duplicate evidence", "Duplicate reference",
    "Invalid rate", "Mismatched marker denominator", "Missing reference", "Missing experiment", "Invalid latency"]) {
    assert(errors.some((error) => error.includes(fragment)), fragment);
  }
});

test("published latency differences use both LAB-27 client files", () => {
  assert.equal(latencyDifference(matched)?.toFixed(2), "2.53");
  assert.equal(latencyDifference(datasets[1]), null);
  assert.equal(mean([]), null);
  for (const mode of ["IDS", "IPS"] as const) {
    const samples = latencies.filter((entry) => entry.mode === mode);
    assert.equal(samples.length, 5);
    assert.equal(mean(samples.map(({ ms }) => ms))?.toFixed(4), matched.modes[mode].meanMs?.toFixed(4));
    assert(samples.every((entry) => entry.scenarioId === matched.id && entry.provenance === "Client output"));
  }
});

test("public EVE records contain only the reviewed LAB-27 marker fields", () => {
  assert.deepEqual(reviewedEve.skipped, []);
  assert.equal(reviewedEve.events.length, 6);
  assert.equal(filterEve(reviewedEve.events, { sid: "1000015", action: "allowed" }).length, 3);
  assert.equal(filterEve(reviewedEve.events, { sid: "1000015", action: "blocked" }).length, 3);
  for (const { raw } of reviewedEve.events) {
    assert.deepEqual(Object.keys(raw).sort(), ["alert", "dest_ip", "event_type", "src_ip", "timestamp"]);
    assert.deepEqual(Object.keys(raw.alert as object).sort(), ["action", "severity", "signature", "signature_id"]);
  }
});

test("results retain the supplied counts, unavailable cells and denominators", () => {
  assert.equal(fraction(matched.modes.IDS.prevented), "0/3");
  assert.equal(percent(matched.modes.IDS.prevented!), 0);
  assert.equal(percent({ count: 0, total: 0 }), null);
  assert.equal(fraction(datasets[1].modes.IDS.prevented), "Unavailable");
  assert.equal(fraction(datasets[1].modes.IPS.legitimate), "6/6");
});

test("synthetic EVE entries retain originals, report skipped lines and support combined filters", () => {
  const syntheticAlert = { timestamp: "2000-01-01T00:00:00Z", event_type: "alert", src_ip: "192.0.2.1",
    dest_ip: "192.0.2.2", alert: { signature_id: 1, action: "blocked", severity: 3, signature: "<b>synthetic</b>" } };
  const syntheticFlow = { timestamp: "2000-01-02T00:00:00Z", event_type: "flow", src_ip: "192.0.2.2" };
  const input = [JSON.stringify(syntheticAlert), "{broken", "", "[]", JSON.stringify(syntheticFlow), '{"timestamp":"invalid"}'].join("\r\n");
  const { events, skipped } = parseEve(input);
  assert.deepEqual(skipped, [2, 4, 6]);
  assert.equal(events.length, 2);
  assert.deepEqual(events[0].raw, syntheticAlert);
  assert.equal(events[1].sid, null);
  assert.equal(filterEve(events, { type: "alert", from: "2000-01-01T00:00:00Z", to: "2000-01-01T12:00:00Z", source: "192.0.2.1", sid: "1", action: "blocked" }).length, 1);
  assert.equal(filterEve(events, { from: "2000-01-02T00:00:00Z", sid: "1" }).length, 0);
  assert.equal(filterEve(events, { to: "1999-12-30T00:00:00Z" }).length, 0);
  assert.deepEqual(parseEve(""), { events: [], skipped: [] });
});

test("local search and educational simulation cover intended interactions", () => {
  const entries = [{ title: "Matched HTTP", href: "/experiments/ids-vs-ips/", description: "Detection and prevention" }];
  assert.deepEqual(searchEntries(entries, "http PREVENTION"), entries);
  assert.deepEqual(searchEntries(entries, "http scan"), []);
  assert.deepEqual(simulate("IDS", "marker"), { detected: true, blocked: false, delivered: true });
  assert.deepEqual(simulate("IPS", "marker"), { detected: true, blocked: true, delivered: false });
  for (const mode of ["IDS", "IPS"] as const) {
    assert.deepEqual(simulate(mode, "legitimate"), { detected: false, blocked: false, delivered: true });
  }
});
