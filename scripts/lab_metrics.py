
import argparse
import csv
import json
import tempfile
from pathlib import Path

from scripts.eve_parser import parse_file


def ratio(numerator, denominator):
    return round(numerator / denominator * 100, 2) if denominator else None


def confusion_matrix(pairs):
    counts = {"TP": 0, "FP": 0, "TN": 0, "FN": 0}

    for expected, observed in pairs:
        if expected and observed:
            counts["TP"] += 1
        elif not expected and observed:
            counts["FP"] += 1
        elif not expected and not observed:
            counts["TN"] += 1
        else:
            counts["FN"] += 1

    return counts


def calculate_metrics(counts):
    tp = counts["TP"]
    fp = counts["FP"]
    tn = counts["TN"]
    fn = counts["FN"]

    return {
        **counts,
        "precision_pct": ratio(tp, tp + fp),
        "recall_pct": ratio(tp, tp + fn),
        "false_positive_rate_pct": ratio(fp, fp + tn),
        "accuracy_pct": ratio(tp + tn, tp + fp + tn + fn),
        "f1_pct": ratio(2 * tp, 2 * tp + fp + fn)
    }


def optional_bool(value):
    value = (value or "").strip().lower()

    if value == "":
        return None
    if value == "true":
        return True
    if value == "false":
        return False

    raise ValueError(f"Invalid Boolean value: {value}")


def analyze_eve(source):
    alerts = 0
    block_records = 0

    with tempfile.TemporaryDirectory() as directory:
        normalized = Path(directory) / "events.jsonl"

        summary = parse_file(source, normalized)

        if summary["malformed_records"]:
            raise ValueError(f"Malformed EVE records in {source}")

        with normalized.open(encoding="utf-8") as file:
            for line in file:
                event = json.loads(line)

                if event["event_type"] == "alert":
                    alerts += 1

                if (
                    event["action"] == "blocked"
                    or event["verdict"] == "drop"
                ):
                    block_records += 1

    return alerts, block_records


def build_report(manifest):
    groups = {}
    seen = set()

    with open(manifest, encoding="utf-8-sig", newline="") as file:
        for row in csv.DictReader(file):
            phase = row["phase"]
            scenario = row["scenario"]
            key = (phase, scenario)

            if key in seen:
                raise ValueError(f"Duplicate scenario: {key}")

            seen.add(key)

            truth = row["ground_truth"].strip().lower()

            if truth not in ("positive", "negative"):
                raise ValueError(f"Invalid ground truth: {truth}")

            alerts, block_records = analyze_eve(row["eve_path"])

            groups.setdefault(phase, []).append({
                "scenario": scenario,
                "ground_truth": truth,
                "alerts": alerts,
                "detected": alerts > 0,
                "reported_block_records": block_records,
                "expected_block": optional_bool(row["expected_block"]),
                "observed_block": optional_bool(row["observed_block"])
            })

    report = {}

    for phase, cases in groups.items():
        detection_pairs = [
            (case["ground_truth"] == "positive", case["detected"])
            for case in cases
        ]

        prevention_pairs = [
            (case["expected_block"], case["observed_block"])
            for case in cases
            if case["expected_block"] is not None
            and case["observed_block"] is not None
        ]

        prevention = None

        if prevention_pairs:
            prevention = calculate_metrics(
                confusion_matrix(prevention_pairs)
            )

        report[phase] = {
            "scenarios": len(cases),
            "total_alerts": sum(c["alerts"] for c in cases),
            "detection": calculate_metrics(
                confusion_matrix(detection_pairs)
            ),
            "prevention": prevention,
            "prevention_scored_scenarios": len(prevention_pairs),
            "latency_ms": None,
            "details": cases
        }

    return report


def main():
    parser = argparse.ArgumentParser(
        description="Calculate Suricata experiment metrics"
    )

    parser.add_argument("manifest")
    parser.add_argument("output")
    args = parser.parse_args()

    report = build_report(args.manifest)

    Path(args.output).write_text(
        json.dumps(report, indent=2) + "\n",
        encoding="utf-8"
    )

    for phase, result in report.items():
        print(f"\n=== {phase.upper()} ===")
        print(json.dumps(result["detection"], indent=2))
        print("Total alerts:", result["total_alerts"])
        print("Prevention:", result["prevention"])


if __name__ == "__main__":
    main()
