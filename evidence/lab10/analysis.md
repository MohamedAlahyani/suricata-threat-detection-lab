# Lab 10 - Suricata Detection Experiments

Date: 2026-11-26
Source: 192.168.56.10
Target: 192.168.57.30
Sensor interface: ens37
Suricata version: 8.0.3
Ruleset: Emerging Threats Open
Loaded rules: 53593
Failed rules: 0

## Normal traffic

Four ICMP informational alerts.
One curl user-agent hunting alert.
One Python HTTP server banner alert.

## TCP connect scan

Ports tested: 21, 22, 23, 80, 443.
Open ports: 22 and 80.
Filtered ports: 21, 23 and 443.
Scan traffic was captured and recorded as flows.
No scan-specific alerts were generated.

## Positive signature test

A harmless HTTP request containing an Nmap
user-agent string generated two alerts.

SID 2009358:
ET SCAN Nmap Scripting Engine User-Agent Detected

SID 2024364:
ET SCAN Possible Nmap User-Agent Observed

Both alerts had priority 1 and action allowed.
The HTTP response was 200 OK.

## Conclusion

Suricata successfully detected recognizable
Nmap application-layer signatures.

The TCP connect scan was visible but did not
trigger a scan-specific alert.

The positive test demonstrates signature matching,
not behavioural port-scan detection.

Normal packet forwarding remained operational.
