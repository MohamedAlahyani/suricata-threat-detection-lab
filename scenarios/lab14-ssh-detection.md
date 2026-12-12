# LAB-14 — Repeated SSH Activity Detection

## General Information

- Author: Mouad Hassari
- Reviewer: Mohammed Alahyani
- Date: 2026-12-05
- Suricata: 8.0.3
- Mode: Offline PCAP replay
- Status: Tested locally

## Objective

Evaluate repeated SSH connection activity and correlate network observations with server-confirmed authentication outcomes.

## Environment

- Kali: 192.168.56.10
- Victim: 192.168.57.30
- SSH port: 22
- Sensor interface: ens37
- Isolated VMware laboratory

## Reproduction Procedure

1. Start capturing SSH traffic on the sensor.
2. Establish a successful SSH connection using the laboratory account.
3. Generate three controlled authentication failures using an incorrect dummy password.
4. Stop the packet capture.
5. Collect and sanitize the victim's authentication logs.
6. Validate the local Suricata rule.
7. Replay the packet capture using the local rule.
8. Correlate SSH metadata and authentication logs using source ports and UTC timestamps.

An additional successful connection occurred during the actual experiment and was retained in the results.

## Detection Rule

- SID: 1000141
- Revision: 1
- Action: Alert
- Threshold: Three TCP SYN packets within 30 seconds
- Tracking: Source IP
- Scope: Laboratory victim's SSH service

## Results

| Metric | Result |
|---|---:|
| Packets analyzed | 705 |
| SSH connections | 5 |
| Successful authentications | 2 |
| Failed authentications | 3 |
| Custom alerts | 1 |
| Rule validation failures | 0 |

## Correlation Timeline

All timestamps are UTC.

| TCP SYN | Source port | Authentication time | Outcome |
|---|---:|---|---|
| 21:20:04 | 49704 | 21:20:08 | Successful |
| 21:20:51 | 60446 | 21:20:54 | Successful |
| 21:21:20 | 51906 | 21:21:24 | Failed |
| 21:21:27 | 51920 | 21:21:30 | Failed |
| 21:21:36 | 49678 | 21:21:40 | Failed |

The detection alert occurred at 21:21:20.979166 UTC, approximately 3.64 seconds before the corresponding authentication failure was recorded.

## Evidence

- [Detection rule](../rules/lab14.rules)
- [Packet capture](../captures/lab14/ssh-activity.pcap)
- [Validation output](../evidence/lab14/validation.txt)
- [Sanitized authentication logs](../evidence/lab14/ssh-auth-final.log)
- [SSH metadata](../evidence/lab14/ssh-events.json)
- [Detection alerts](../evidence/lab14/alerts.json)
- [SYN packet timeline](../evidence/lab14/syn-packets.txt)
- [Experimental analysis](../evidence/lab14/analysis.md)

## Limitations

SSH authentication is encrypted. Network-only evidence cannot establish whether a password was accepted or rejected.

Repeated legitimate connections can trigger connection-rate alerts.

The observed alert timestamp does not demonstrate three SYN packets within the preceding 30 seconds. This unexpected threshold behavior requires further investigation.

The rule was tested offline without modifying the existing live IDS configuration.

## Conclusion

All five SSH connections were successfully correlated with server authentication logs. The experiment demonstrates the importance of combining network monitoring with host-based authentication evidence.

Independent teammate verification remains pending.