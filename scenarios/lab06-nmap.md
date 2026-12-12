# LAB-06 — Controlled Nmap Traffic

## General Information

- Author: Mouad Hassari
- Date: 2026-11-25
- Status: Tested locally
- Independent review: Pending

## Objective

Demonstrate and explain open, closed and filtered TCP port states using authorized Nmap experiments.

## Prerequisites

- Kali attacker: 192.168.56.10
- Ubuntu victim: 192.168.56.30
- Isolated laboratory network
- Nmap and tcpdump
- Operational victim services

## Reproduction

Follow the recorded commands and firewall conditions in the command log and experimental analysis.

All scanning must remain restricted to the authorized victim.

## Actual Results

- TCP port 22: Open
- TCP port 80: Open
- TCP ports 21, 23 and 443: Filtered
- TCP port 8080: Closed during the temporary firewall experiment

The original firewall configuration was restored after testing.

## Evidence

- [Commands](../evidence/lab06/commands.txt)
- [Analysis](../evidence/lab06/analysis.md)
- [TCP connect results](../evidence/lab06/tcp-connect.txt)
- [TCP SYN results](../evidence/lab06/tcp-syn.txt)
- [Closed-port results](../evidence/lab06/closed-port.txt)
- [TCP connect capture](../captures/lab06/tcp-connect.pcap)
- [TCP SYN capture](../captures/lab06/tcp-syn.pcap)
- [Closed-port capture](../captures/lab06/closed-port.pcap)

## Conclusion

The observed port states were consistent with the victim's listening services, firewall behavior and captured TCP exchanges.