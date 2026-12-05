# LAB-10 — Initial Suricata Detection Experiments

## General Information

- Author: Mouad Hassari
- Date: 2026-11-26
- Status: Partially validated
- Independent review: Pending

## Objective

Evaluate Suricata's ability to observe and detect controlled reconnaissance-related traffic.

## Prerequisites

- Three-VM routed laboratory topology
- Kali: 192.168.56.10
- Victim: 192.168.57.30
- Suricata 8.0.3
- Emerging Threats Open ruleset
- IDS mode on ens37

## Reproduction

Use the documented scan parameters and controlled HTTP signature test described in the experimental analysis.

## Actual Results

| Experiment | Result |
|---|---|
| Normal network traffic | ICMP and HTTP alerts |
| TCP connect scan | Captured without a scan-specific alert |
| Controlled Nmap user-agent request | Two Nmap-related signature alerts |
| HTTP service availability | HTTP 200 OK |

## Detection Signatures

- SID 2009358: ET SCAN Nmap Scripting Engine User-Agent Detected
- SID 2024364: ET SCAN Possible Nmap User-Agent Observed

Both alerts were recorded with action allowed.

## Evidence

- [Experimental analysis](../evidence/lab10/analysis.md)
- [Scan results](../evidence/lab10/scan-results.txt)
- [Scan capture](../captures/lab10/scan-traffic.pcap)
- [Positive alerts](../evidence/lab10/positive-alerts.json)
- [Readable alerts](../evidence/lab10/positive-alerts.log)
- [Flow records](../evidence/lab10/scan-flows.json)
- [Baseline alerts](../evidence/lab10/eve-alerts.json)
- [Capture statistics](../evidence/lab10/capture-stats.json)
- [Configuration validation](../evidence/lab10/validation.txt)

## Limitations

The positive detection experiment used a simulated Nmap user-agent rather than an actual Nmap application-layer scan.

The saved packet capture corresponds to the negative TCP scan experiment, not the positive HTTP signature test.

Behavioural port-scan detection remains outstanding and will be investigated during Lab 13.

## Conclusion

Suricata successfully observed laboratory traffic and detected recognizable application-layer signatures without blocking normal communication.