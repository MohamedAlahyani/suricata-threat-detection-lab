# LAB-13 - Scan and Service Enumeration Detection

Author: Mouad Hassari
Date: 2026-12-05
Suricata: 8.0.3
Mode: Offline IDS PCAP replay
Interface: ens37

## Detection Rules

SID 1000131:
Threshold-based detection of five TCP SYN
packets from the same source within 10 seconds.

SID 1000132:
Detection of a recognizable HTTP service probe.

Both rules were validated successfully.
Rules loaded: 2
Rules failed: 0

## Experimental Results

TCP scan:
- 15 packets
- 1 alert from SID 1000131

Service enumeration:
- 86 packets
- 1 alert from SID 1000131
- 3 alerts from SID 1000132

Benign SSH and HTTP:
- 55 packets
- 0 custom-rule alerts

Total:
- 156 packets
- 5 alerts
- 0 reported kernel packet drops

## Limitations

SID 1000131 counts SYN packets rather than
distinct destination ports.

Repeated legitimate connections may therefore
trigger the rule.

SID 1000132 matches a specific HTTP probe
and cannot detect every enumeration method.

Zero false alerts in the benign control does
not establish a universal zero false-positive rate.

## Conclusion

Both controlled reconnaissance experiments
generated the intended detection alerts.

The benign control generated no custom alerts.

The detection gap observed in Lab 10 was
addressed for the tested scan pattern.

The experimental rules were evaluated offline.
The production laboratory IDS configuration
was not modified.
