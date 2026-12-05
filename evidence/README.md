# Experimental Evidence

This directory contains reviewed experimental results from the isolated Suricata threat detection laboratory.

## Evidence Index

| Lab | Experiment | Contributor | Status |
|---|---|---|---|
| 05 | Normal baseline traffic | Mouad Hassari | Tested locally |
| 06 | Controlled Nmap traffic | Mouad Hassari | Tested locally |
| 08 | Routed network validation | Shared | Independent review pending |
| 09 | Suricata IDS configuration | Mouad Hassari | Local practice implementation; teammate verification pending |
| 10 | Initial detection experiments | Mouad Hassari | Partially validated |
| 13 | Scan and service enumeration detection | Mouad Hassari | Tested locally |
| 14 | Repeated SSH activity detection | Mouad Hassari | Tested locally |
| 17 | False-positive measurement and tuning | Mouad Hassari | Tested locally |
| 24 | EVE JSON parser | Mouad Hassari | Tested locally |
| 25 | Detection and prevention metrics | Mouad Hassari | Detection validated; IPS pending |

## Experimental Limitations

The initial five-port TCP connect scan did not generate a scan-specific alert.

A controlled HTTP request containing an Nmap user-agent successfully triggered two Nmap-related signatures. This demonstrates signature matching rather than behavioural port-scan detection.

Behavioural detection will be investigated during Lab 13.

## Evidence Handling

- Original evidence is retained privately.
- Only reviewed and sanitized evidence is published.
- Local practice implementations are not considered another contributor's official work.
- Independent teammate verification is required before final acceptance.

## Available Results

- [Lab 05 — Baseline traffic](lab05/)
- [Lab 06 — Nmap experiments](lab06/)
- [Lab 10 — Detection experiments](lab10/)
- [Lab 13 — Scan and enumeration detection](lab13/)
- [Lab 14 — Repeated SSH activity](lab14/)
- [Lab 17 — False-positive measurement and tuning](lab17/)
- [Lab 24 — EVE JSON parser](lab24/)
- [Lab 25 — Detection and prevention metrics](lab25/)