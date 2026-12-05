# Lab 5 - Normal Traffic Baseline

Date: 2026-11-25
Interface: eth0
Kali: 192.168.56.10
Victim: 192.168.56.30

| Traffic | Protocol | Initial Source Port | Repeated Source Port | Destination Port |
|---|---|---|---|---|
| Ping | ICMP | N/A | N/A | N/A |
| SSH | TCP | 34324 | 60730 | 22 |
| HTTP | TCP | 40274 | 49228 | 80 |

## Observations

- ICMP: Four echo requests and four replies.
- SSH: TCP handshake, session traffic and graceful termination.
- HTTP: TCP handshake, GET request and 200 OK response.
- HTTP application content is readable in plaintext.
- SSH session content is encrypted after key establishment.
- Repeated capture: 199 packets, zero kernel drops.
- Repeated traffic matches the initial baseline.

## Conclusion

Normal ICMP, SSH and HTTP traffic was successfully
captured and analysed. Repeated testing confirmed
consistent communication patterns despite changing
client source ports.
