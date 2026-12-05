
import argparse
import json
from collections import Counter
from pathlib import Path


def normalize(event):
    alert = event.get("alert")
    if not isinstance(alert, dict):
        alert = {}

    verdict = event.get("verdict")
    if not isinstance(verdict, dict):
        verdict = {}

    return {
        "timestamp": event.get("timestamp"),
        "event_type": event.get("event_type"),
        "src_ip": event.get("src_ip"),
        "src_port": event.get("src_port"),
        "dest_ip": event.get("dest_ip"),
        "dest_port": event.get("dest_port"),
        "proto": event.get("proto"),
        "sid": alert.get("signature_id"),
        "signature": alert.get("signature"),
        "action": alert.get("action", event.get("action")),
        "verdict": verdict.get("action"),
    }


def parse_file(source, destination):
    source = Path(source)
    destination = Path(destination)

    if source.resolve() == destination.resolve():
        raise ValueError("Input and output must be different files.")

    counts = Counter()
    valid = 0
    malformed = 0
    blank = 0

    with source.open("r", encoding="utf-8-sig") as src:
        with destination.open("w", encoding="utf-8") as dst:
            for number, line in enumerate(src, start=1):

                if not line.strip():
                    blank += 1
                    continue

                try:
                    event = json.loads(line)

                    if not isinstance(event, dict):
                        raise ValueError("Expected JSON object")

                except (json.JSONDecodeError, ValueError):
                    malformed += 1
                    print(f"Skipped malformed record: line {number}")
                    continue

                record = normalize(event)
                event_type = record["event_type"]

                if not isinstance(event_type, str):
                    event_type = "unknown"

                counts[event_type] += 1
                valid += 1

                dst.write(json.dumps(record) + "\n")

    return {
        "valid_records": valid,
        "malformed_records": malformed,
        "blank_lines": blank,
        "event_counts": dict(sorted(counts.items()))
    }


def main():
    parser = argparse.ArgumentParser(
        description="Normalize Suricata EVE JSON records"
    )
    parser.add_argument("input")
    parser.add_argument("output")
    args = parser.parse_args()

    summary = parse_file(args.input, args.output)
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
