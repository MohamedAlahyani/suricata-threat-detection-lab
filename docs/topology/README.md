# Laboratory Network Topology

## Architecture

The project uses three virtual machines running in VMware Workstation. The Suricata sensor acts as an intermediate router and intrusion detection system.

## Machine Inventory

| Machine | Operating System | Interface | IP Address |
|---|---|---|---|
| Kali attacker | Kali Linux | eth0 | 192.168.56.10/24 |
| Suricata sensor | Ubuntu Server 26.04.1 | ens37 | 192.168.56.20/24 |
| Suricata sensor | Ubuntu Server 26.04.1 | ens38 | 192.168.57.20/24 |
| Victim server | Ubuntu Server 26.04.1 | ens33 | 192.168.57.30/24 |

## Network Segments

- suricata-lab: 192.168.56.0/24
- suricata-victim: 192.168.57.0/24

## Routing

Kali reaches the victim subnet through 192.168.56.20.

The victim reaches the Kali subnet through 192.168.57.20.

IPv4 forwarding is enabled on the sensor.

## Network Isolation

The NAT adapter is disconnected during security experiments. No external default route is configured. All security tests are restricted to the authorized laboratory.

## Victim Services

- TCP 22: OpenSSH
- TCP 80: Python HTTP test server

## Intrusion Detection

- Suricata version: 8.0.3
- Capture interface: ens37
- Capture mechanism: AF_PACKET
- Mode: IDS
- Ruleset: Emerging Threats Open
- Loaded rules during Lab 10: 53,593
- Event log: /var/log/suricata/eve.json

## Verification

The local implementation demonstrated:

- Successful ICMP, SSH and HTTP communication.
- Persistent static routes.
- Packet visibility on both sensor interfaces.
- TTL reduction during forwarding.
- Loss of end-to-end connectivity when forwarding is disabled.
- Restoration of connectivity when forwarding is enabled.

## Contribution and Review

Local implementation and verification: Mouad Hassari.

Independent teammate verification: Pending.