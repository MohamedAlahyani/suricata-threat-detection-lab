# LAB-25 — Detection and Prevention Metrics

## General Information

- Author: Mouad Hassari
- Reviewer: Mohammed Alahyani
- Date: 2026-12-05
- Python: 3.13.14
- Status: Detection metrics validated locally

## Objective

Implement a reproducible metrics calculator using normalized Suricata EVE JSON records and labeled experimental scenarios.

## Implementation

The calculator reuses the Lab 24 EVE JSON parser.

Features include:

- Ground-truth experiment manifest.
- Scenario-level confusion matrices.
- Automatic alert counting.
- Precision, recall, accuracy and F1 score.
- False-positive rate calculation.
- Separate detection and prevention metrics.
- Reported blocking-event counting.
- Handling of undefined metrics.
- Reproducible JSON report generation.

## Scoring Methodology

The scoring unit is one experimental scenario.

A scenario is considered detected when at least one alert is generated.

Prevention metrics require expected blocking outcomes and independently observed client/server outcomes. Detection alerts alone do not establish successful prevention.

## Experimental Results

| Metric | Baseline | Tuned |
|---|---:|---:|
| True positives | 2 | 2 |
| False positives | 1 | 0 |
| True negatives | 1 | 2 |
| False negatives | 0 | 0 |
| Precision | 66.67% | 100% |
| Recall | 100% | 100% |
| False-positive rate | 50% | 0% |
| Accuracy | 75% | 100% |
| F1 score | 80% | 100% |
| Total alerts | 6 | 4 |

The calculated results match the manual Lab 17 calculations.

## Validation

- Seven metrics calculator tests passed.
- Seven existing parser tests passed.
- All 14 automated tests passed.
- Reports were generated twice.
- SHA-256 hashes confirmed identical report contents.
- Prevention calculation logic was tested using synthetic outcomes.

## Reproduction

Run from the repository root:

`python -m scripts.lab_metrics evidence/lab25/experiments.csv evidence/lab25/metrics-report.json`

`python -m unittest discover -s tests -v`

## Evidence

- [Metrics calculator](../scripts/lab_metrics.py)
- [Automated tests](../tests/test_lab_metrics.py)
- [Experiment manifest](../evidence/lab25/experiments.csv)
- [Metrics report](../evidence/lab25/metrics-report.json)
- [Repeated report](../evidence/lab25/metrics-report-repeat.json)
- [Reproducibility verification](../evidence/lab25/reproducibility.txt)
- [Unit test results](../evidence/lab25/unit-tests.txt)

## Limitations

Actual IPS prevention outcomes have not yet been measured.

Client/server blocking evidence must be incorporated after the inline IPS experiments.

Latency remains unmeasured.

Only four unique scenarios were evaluated under two rule configurations. The results cannot be generalized to other environments.

Independent teammate verification remains pending.

## Conclusion

The calculator successfully reproduced the manually calculated detection metrics and generated identical reports across repeated executions.

The implementation provides a foundation for the graphical dashboard and the final IDS versus IPS comparison.