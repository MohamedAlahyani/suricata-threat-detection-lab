# LAB-13 — Scan and Service Enumeration Detection

## General Information

- Author: Mouad Hassari
- Date: 2026-12-05
- Suricata version: 8.0.3
- Status: Tested locally
- Independent review: Pending

## Objective

Evaluate custom Suricata detection rules against controlled reconnaissance traffic and normal network activity.

## Environment

- Kali: 192.168.56.10
- Victim: 192.168.57.30
- Sensor interface: ens37
- Detection mode: Offline PCAP replay
- Isolated VMware laboratory

## Detection Rules

| SID | Purpose | Detection method |
|---|---|---|
| 1000131 | Possible TCP port scan | Five SYN packets within 10 seconds |
| 1000132 | Possible HTTP service enumeration | HTTP probe signature matching |

Both rules passed syntax validation with zero failures.

## Experimental Results

| Experiment | Packets | SID 1000131 | SID 1000132 |
|---|---:|---:|---:|
| TCP scan | 15 | 1 | 0 |
| Service enumeration | 86 | 1 | 3 |
| Benign SSH/HTTP | 55 | 0 | 0 |
| Total | 156 | 2 | 3 |

Both intended detection scenarios generated alerts. No false alerts were observed during the benign control.

## Reproduction and Evidence

- [Custom detection rules](../rules/lab13.rules)
- [Reproduction commands](../evidence/lab13/commands.txt)
- [Rule validation](../evidence/lab13/validation.txt)
- [Alert table](../evidence/lab13/alert-table.tsv)
- [Experimental analysis](../evidence/lab13/analysis.md)
- [TCP scan capture](../captures/lab13/tcp-scan.pcap)
- [Service enumeration capture](../captures/lab13/service-scan.pcap)
- [Benign traffic capture](../captures/lab13/benign.pcap)
- [Detection logs](../evidence/lab13/)

## Limitations

The TCP detection rule counts SYN packets rather than unique destination ports. Frequent legitimate connections may therefore trigger it.

The service enumeration rule detects a specific HTTP probe and does not cover every enumeration technique.

The absence of false alerts in one benign experiment does not establish a universal zero false-positive rate.

The custom rules were evaluated through offline replay rather than live deployment.

## Conclusion

Both controlled reconnaissance experiments were successfully detected. The detection gap identified during Lab 10 was addressed for the tested scan pattern without modifying the existing live IDS configuration.