# LAB-17 — Measure and Reduce False Positives

## General Information

- Author: Mouad Hassari
- Reviewer: Mohammed Alahyani
- Date: 2026-12-05
- Suricata: 8.0.3
- Mode: Offline PCAP replay
- Status: Tested locally

## Objective

Reduce unwanted detection alerts while maintaining detection of controlled reconnaissance scenarios.

## Methodology

Four labeled packet captures were evaluated using the original and modified detection rules.

The scoring unit was one scenario. A scenario was classified as detected when at least one custom alert was generated.

The same packet captures were used for both evaluations. All four SHA-256 checksum checks passed after the tuned replay.

## Rule Modifications

SID 1000131:

- Destination scope changed to exclude port 80.
- SYN threshold reduced from five to three packets.
- Time window retained at 10 seconds.
- Revision increased from 1 to 2.

SID 1000132 remained unchanged.

## Reproduction Procedure

1. Retrieve the four packet captures and both rule files from the repository.
2. Replay each capture using before.rules and Suricata 8.0.3.
3. Save each experiment in a separate baseline results directory.
4. Repeat using after.rules and fresh tuned results directories.
5. Count alerts in each fast.log file.
6. Classify each scenario using the ground-truth labels.
7. Compare confusion matrices and performance metrics.

Use the Suricata -r option for PCAP replay, -S for the selected ruleset, -c for the laboratory configuration, and -l for the output directory. Disable the Unix command socket for offline replay.

Load only one experimental ruleset at a time.

## Experimental Results

| Scenario | Ground truth | Before | After |
|---|---|---:|---:|
| TCP scan | Positive | 1 | 1 |
| Service enumeration | Positive | 4 | 3 |
| Benign SSH/HTTP | Negative | 0 | 0 |
| Benign HTTP burst | Negative | 1 | 0 |
| Total alerts | | 6 | 4 |

## Confusion Matrix

| Metric | Before | After |
|---|---:|---:|
| True positives | 2 | 2 |
| False positives | 1 | 0 |
| True negatives | 1 | 2 |
| False negatives | 0 | 0 |

## Performance

| Metric | Before | After |
|---|---:|---:|
| Precision | 66.67% | 100% |
| Recall | 100% | 100% |
| False-positive rate | 50% | 0% |
| Accuracy | 75% | 100% |

## Evidence

- [Packet captures](../captures/lab17/inputs/)
- [Original rules](../evidence/lab17/before.rules)
- [Modified rules](../evidence/lab17/after.rules)
- [Rule differences](../evidence/lab17/rule-changes.diff)
- [Ground-truth labels](../evidence/lab17/labels.tsv)
- [Input checksums](../evidence/lab17/input-checksums.txt)
- [Rule validation](../evidence/lab17/validation.txt)
- [Alert comparison](../evidence/lab17/comparison.tsv)
- [Performance metrics](../evidence/lab17/metrics.tsv)
- [Baseline results](../evidence/lab17/baseline/)
- [Tuned results](../evidence/lab17/tuned/)
- [Experimental analysis](../evidence/lab17/analysis.md)

## Limitations

Excluding port 80 creates a coverage limitation for the SYN detection rule.

The rule counts SYN packets rather than distinct destination ports. Lowering its threshold may introduce false positives in other traffic patterns.

Only four scenarios were evaluated, and the same dataset was used for tuning and evaluation. Independent testing is required.

The existing live IDS configuration was not modified.

## Conclusion

The observed false positive was eliminated while both positive scenarios remained detectable. Total alerts decreased by 33.33%.

Lab 16 integration and independent teammate verification remain pending.