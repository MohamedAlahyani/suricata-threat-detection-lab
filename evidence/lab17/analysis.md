# LAB-17 - Measure and Reduce False Positives

Author: Mouad Hassari
Date: 2026-12-05
Suricata: 8.0.3
Mode: Offline PCAP replay

## Methodology

Four labeled scenarios were evaluated.
The scoring unit was one scenario.
A scenario was considered detected if at
least one custom alert was generated.

Identical packet captures were replayed
before and after rule tuning.

All four input checksum checks passed
after the tuned replay.

## Results

Scenario             Before  After
TCP scan             1       1
Service enumeration  4       3
Benign SSH/HTTP      0       0
Benign HTTP burst    1       0

Total alerts: 6 before, 4 after.

## Confusion Matrix

Before: TP=2, FP=1, TN=1, FN=0
After:  TP=2, FP=0, TN=2, FN=0

Precision: 66.67% to 100%
Recall: 100% to 100%
False-positive rate: 50% to 0%
Accuracy: 75% to 100%

## Limitations

The tuning is specific to this laboratory.
The modified SYN rule excludes port 80,
creating a coverage limitation.

The rule still counts SYN packets rather
than distinct destination ports.

Only four scenarios were evaluated.
Perfect measured accuracy does not establish
perfect detection in other environments.

Tuning and evaluation used the same dataset.
Independent testing is required.

## Conclusion

The observed false positive was eliminated
without losing scenario-level detection
of either positive test.

The live IDS configuration was unchanged.

Lab 16 integration and independent teammate
verification remain pending.
