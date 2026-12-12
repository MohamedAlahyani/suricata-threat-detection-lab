# LAB-24 — EVE JSON Parser

## General Information

- Author: Mouad Hassari
- Reviewer: Mohammed Alahyani
- Date: 2026-12-05
- Python: 3.13.14
- Suricata: 8.0.3
- Status: Tested locally

## Objective

Implement a reusable streaming parser that normalizes Suricata EVE JSON records for subsequent metrics calculation and dashboard visualization.

## Implementation

The parser uses the Python standard library without external dependencies.

Features include:

- Line-by-line JSON processing.
- Normalized event fields.
- Timestamp and endpoint preservation.
- Signature ID and action extraction.
- Missing optional field handling.
- Malformed record detection and counting.
- Event type aggregation.
- Input and output file protection.
- Normalized JSONL output.

## Experimental Results

| Event type | Lab 13 | Lab 14 | Total |
|---|---:|---:|---:|
| Alert | 1 | 1 | 2 |
| Flow | 8 | 5 | 13 |
| SSH | 0 | 5 | 5 |
| Statistics | 1 | 1 | 2 |
| Total | 10 | 12 | 22 |

No malformed records were observed in the real datasets.

Independent verification using PowerShell ConvertFrom-Json produced identical source event counts.

## Automated Testing

All seven automated tests passed:

- Alert normalization.
- Flow normalization.
- Missing fields.
- Blocked event handling.
- Invalid optional objects.
- Mixed valid and malformed records.
- Input and output protection.

## Reproduction

Run from the repository root:

`python -m unittest discover -s tests -v`

`python scripts/eve_parser.py evidence/lab13/tcp-results/eve.json evidence/lab24/normalized-tcp.jsonl`

`python scripts/eve_parser.py evidence/lab14/results/eve.json evidence/lab24/normalized-ssh.jsonl`

## Evidence

- [Parser implementation](../scripts/eve_parser.py)
- [Automated tests](../tests/test_eve_parser.py)
- [Test results](../evidence/lab24/unit-tests.txt)
- [Independent verification](../evidence/lab24/independent-counts.txt)
- [Normalized TCP events](../evidence/lab24/normalized-tcp.jsonl)
- [Normalized SSH events](../evidence/lab24/normalized-ssh.jsonl)

## Limitations

Actual IPS blocking records have not yet been evaluated. Blocking-field handling was verified using synthetic data.

Timestamps are preserved in their original representation rather than converted to a common timezone.

The parser extracts selected fields rather than retaining every original EVE attribute.

Lab 23 integration and independent teammate verification remain pending.

## Conclusion

The parser successfully processed all 22 real EVE records and passed all seven automated tests. It provides the foundation for reproducible metrics calculation in Lab 25 and dashboard development in Lab 26.