export const tuning = {
  casesPerPhase: 4,
  replayChecks: 8,
  baseline: { precision: 66.67, falsePositiveRate: 50, alerts: 6, truePositive: 2, falsePositive: 1, trueNegative: 1, falseNegative: 0 },
  tuned: { precision: 100, falsePositiveRate: 0, alerts: 4, truePositive: 2, falsePositive: 0, trueNegative: 2, falseNegative: 0 },
  comparison: [
    { scenario: "TCP scan capture", baseline: 1, tuned: 1 },
    { scenario: "Service scan capture", baseline: 4, tuned: 3 },
    { scenario: "Benign SSH and HTTP", baseline: 0, tuned: 0 },
    { scenario: "Benign HTTP burst", baseline: 1, tuned: 0 },
  ],
};

export const tuningResult = "Scenario-level precision rose from " + tuning.baseline.precision + "% to " + tuning.tuned.precision +
  "% and the false-positive rate fell from " + tuning.baseline.falsePositiveRate + "% to " + tuning.tuned.falsePositiveRate +
  "%. The eight archived replay outputs matched the recorded alert counts across four cases before and four after tuning.";

export const parserReview = {
  repositorySamples: { tcp: 10, ssh: 12 },
  vmExtracts: { ids: 40, ips: 25 },
  fullRunReported: { ids: 873, ips: 332, malformed: 0 },
  tests: { parser: 7, metrics: 7, total: 14 },
};

export const scanEvidence = {
  sid: 1000211,
  idsDecision: "Allowed",
  ipsDecision: "Blocked",
  httpStatus: 200,
  ssh: "Bidirectional SSH flow",
};

export const selectiveEnforcement = "Mouad’s supplied VM exports show SID " + scanEvidence.sid +
  " with an allowed decision in IDS and a blocked decision in IPS for targeted HTTP probe traffic. A separate legitimate HTTP flow returned " +
  scanEvidence.httpStatus + " in each mode, and bidirectional SSH flow records show reachability.";

export const sshReplayLimitation =
  "The original record shows one SSH detection alert. The project authors report that the single-threaded follow-up did not reproduce that alert.";

export const supplementalRecovery =
  "For the supplementary reboot, the project authors report automatic IDS recovery, 53,593 rules loaded, zero rule failures and 1,015 captured packets with zero reported capture drops. The earlier LAB-10 validation independently records the same rule-load count and zero rule failures.";
