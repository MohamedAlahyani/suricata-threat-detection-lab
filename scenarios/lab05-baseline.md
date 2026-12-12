# LAB-05 — Normal Baseline Traffic

## General Information

- Author: Mouad Hassari
- Date: 2026-11-25
- Status: Tested locally
- Independent review: Pending

## Objective

Establish a baseline of normal ICMP, SSH and HTTP traffic for comparison with subsequent security experiments.

## Prerequisites

- Kali attacker: 192.168.56.10
- Ubuntu victim: 192.168.56.30
- Isolated VMware network
- Operational SSH and HTTP services
- tcpdump and Wireshark

## Reproduction

Follow the commands and timestamps recorded in the command log below.

## Expected Results

- Successful ICMP echo requests and replies.
- Successful SSH connection with encrypted session content.
- Successful HTTP request with readable response content.
- Identifiable TCP connection establishment and termination.

## Actual Results

All three protocols were successfully captured and analyzed. The repeated baseline experiment produced consistent network behavior.

## Evidence

- [Command log](../evidence/lab05/commands.txt)
- [Flow table](../evidence/lab05/flow-table.md)
- [ICMP capture](../captures/lab05/baseline-ping.pcap)
- [SSH capture](../captures/lab05/baseline-ssh.pcap)
- [HTTP capture](../captures/lab05/baseline-http.pcap)
- [Repeated baseline](../captures/lab05/baseline-repeat.pcap)

## Limitations

This experiment used the initial two-VM topology before the dedicated Suricata sensor was introduced.

## Conclusion

The baseline provides a reference for distinguishing normal network activity from subsequent controlled security tests.