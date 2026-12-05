# LAB-14 - Repeated SSH Activity

Author: Mouad Hassari
Date: 2026-12-05
Suricata: 8.0.3
Mode: Offline PCAP replay

## Results

Packets analyzed: 705
SSH connections: 5
Successful authentications: 2
Failed authentications: 3
Custom alerts: 1
SID: 1000141

## Correlation

All five SSH connections were correlated
with victim authentication logs using
source ports and UTC timestamps.

Port 49704: Successful
Port 60446: Successful (additional login)
Port 51906: Failed
Port 51920: Failed
Port 49678: Failed

The IDS alert occurred on port 51906
at 21:21:20.979166 UTC.

The corresponding failed authentication
was recorded at 21:21:24.618349 UTC.

## Limitations

SSH authentication traffic is encrypted.

The custom rule detects TCP SYN activity,
not incorrect passwords.

Repeated legitimate connections can also
trigger connection-rate detection.

The observed alert timing does not demonstrate
three SYN packets in the preceding 30 seconds.
Threshold behaviour requires further investigation.

## Conclusion

Network and host evidence were successfully
correlated. Authentication outcomes were
confirmed using victim logs, not network
metadata alone.

The live IDS configuration was unchanged.
Independent teammate verification is pending.
