# Lab 6 - Controlled Nmap Traffic

Date: 2026-11-25
Source: 192.168.56.10
Target: 192.168.56.30
Interface: eth0

## Results

| Port | State | Reason |
|---|---|---|
| 21 | Filtered | No response |
| 22 | Open | SYN-ACK |
| 23 | Filtered | No response |
| 80 | Open | SYN-ACK |
| 443 | Filtered | No response |
| 8080 | Closed during test | RST-ACK |

## Scan comparison

TCP connect scan:
- 15 packets captured.
- Zero kernel drops.
- TCP handshake completed on open ports.
- Connections terminated using RST-ACK.

TCP SYN scan:
- 12 packets captured.
- Zero kernel drops.
- Open ports returned SYN-ACK.
- Client returned RST without completing the handshake.

Closed-port experiment:
- Two packets observed: SYN and RST-ACK.
- Port 8080 was temporarily allowed through UFW.
- No service was listening on port 8080.
- Temporary firewall rule was removed.

## Conclusion

Nmap port states were explained using packet
captures, listening services and firewall behaviour.
All tests were restricted to the isolated victim.
The original firewall configuration was restored.
