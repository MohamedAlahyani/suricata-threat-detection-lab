# Suricata IPS Lab

An advanced network security laboratory focused on the installation, configuration, testing, and evaluation of **Suricata as an Intrusion Detection and Prevention System (IDS/IPS)**.

The goal is to build an isolated cybersecurity laboratory in which controlled network attacks can be generated, detected, analyzed, and eventually blocked using Suricata.

The project also includes custom Suricata detection rules, attack simulations, security log analysis, rule tuning, performance evaluation, and a graphical web dashboard for visualizing security events.

---

# Project Overview

Modern networks constantly face reconnaissance, scanning, exploitation attempts, brute-force activity, suspicious application traffic, and other malicious behavior.

Intrusion Detection Systems and Intrusion Prevention Systems are designed to identify such activity.

This project studies **Suricata**, an open-source network security engine capable of performing:

* Network Intrusion Detection
* Network Intrusion Prevention
* Network Security Monitoring
* Protocol analysis
* Signature-based detection
* Traffic logging
* Security event generation

The project will progressively move from basic network monitoring to a fully functional IPS laboratory.

The general workflow is:

```text
Network Traffic
      |
      v
   Suricata
      |
      +----> Inspect packets
      |
      +----> Analyze protocols
      |
      +----> Apply detection rules
      |
      +----> Generate alerts
      |
      +----> Block selected malicious traffic
      |
      v
 Security Logs
      |
      v
 Log Processing
      |
      v
Security Dashboard
```

---

# Project Objectives

The main objectives of this project are to:

1. Understand the fundamentals of network communication and network security.
2. Understand the difference between IDS and IPS technologies.
3. Install and configure Suricata in a controlled virtual laboratory.
4. Configure Suricata initially as an IDS.
5. Understand and analyze Suricata rules.
6. Create custom Suricata detection rules.
7. Generate controlled security-testing traffic from an attacker machine.
8. Detect different network reconnaissance and attack scenarios.
9. Analyze Suricata alerts and `eve.json` logs.
10. Evaluate detection accuracy and false positives.
11. Tune detection rules based on experimental results.
12. Configure Suricata in IPS mode.
13. Demonstrate the detection and blocking of selected malicious traffic.
14. Process Suricata security logs.
15. Build a graphical web dashboard for security-event analysis.
16. Document the complete laboratory architecture, experiments, results, and conclusions.

---

# Learning Goals

Because this project is being developed from beginner level, it also serves as a practical cybersecurity learning environment.

The project covers several areas of cybersecurity.

## Networking

We will learn and apply concepts including:

* IP addressing
* MAC addressing
* Subnets
* Routing
* Network interfaces
* TCP
* UDP
* ICMP
* Ports
* TCP connections
* TCP flags
* DNS
* HTTP/HTTPS
* SSH
* Packet structures

Understanding networking is essential because Suricata analyzes network traffic at the packet and protocol level.

---

## Linux

The project laboratory will primarily use Linux systems.

Important Linux topics include:

* Linux filesystem structure
* Terminal navigation
* Package management
* Network configuration
* Services
* Processes
* Permissions
* Configuration files
* Log files
* System monitoring

Example tools and commands include:

```bash
ip addr
ip route
ping
ss
cat
grep
tail
nano
systemctl
journalctl
```

---

# Cybersecurity Concepts

The project will introduce concepts such as:

* Asset
* Threat
* Vulnerability
* Exploit
* Attack
* Risk
* Mitigation
* Detection
* Prevention
* Security monitoring
* Intrusion detection
* Intrusion prevention
* Network reconnaissance
* Signature-based detection
* Security alerts
* False positives
* False negatives

---

# IDS vs IPS

One of the main concepts studied in this project is the difference between an IDS and an IPS.

## Intrusion Detection System

An IDS monitors network traffic and generates alerts when suspicious behavior is detected.

```text
Traffic
   |
   v
  IDS
   |
   +----> Analyze
   |
   +----> Detect
   |
   +----> Alert

Traffic continues
```

An IDS primarily provides visibility.

---

## Intrusion Prevention System

An IPS operates inline with network traffic and can actively block malicious traffic.

```text
Traffic
   |
   v
  IPS
   |
   +----> Analyze
   |
   +----> Detect
   |
   +----> Block / Drop
   |
   v
Destination
```

The project will first configure Suricata as an IDS before moving to IPS mode.

This reduces complexity during the initial learning phase and allows detection rules to be tested safely before they are used to block traffic.

---

# Laboratory Architecture

The planned environment contains three primary virtual machines.

```text
                 CONTROLLED LAB NETWORK

┌──────────────────────────┐
│       Kali Linux         │
│                          │
│   Attacker / Tester      │
└─────────────┬────────────┘
              |
              | Test traffic
              |
              v
┌──────────────────────────┐
│      Ubuntu Linux        │
│                          │
│     Suricata IDS/IPS     │
│                          │
│  Detection + Prevention  │
└─────────────┬────────────┘
              |
              | Inspected traffic
              |
              v
┌──────────────────────────┐
│      Victim Server       │
│                          │
│ Linux / Test Services    │
└──────────────────────────┘
```

The Suricata machine will eventually operate between the attacker network and the protected network.

This allows Suricata to inspect traffic before it reaches the victim.

---

# Laboratory Machines

## Kali Linux

Kali Linux will be used as the controlled security-testing machine.

Its purpose is to generate known traffic patterns that Suricata can analyze.

Possible tools include:

* Nmap
* curl
* ping
* DNS utilities
* SSH client
* Wireshark
* tcpdump

All testing performed during this project is intended for the isolated laboratory environment.

---

## Suricata Server

Ubuntu Linux will host Suricata.

Responsibilities include:

* Packet inspection
* Protocol analysis
* Rule processing
* Alert generation
* Event logging
* Traffic blocking
* IPS functionality

Important Suricata components include:

```text
suricata.yaml
```

Main configuration file.

```text
.rules files
```

Detection rules.

```text
eve.json
```

Structured security event log.

---

## Victim Server

The victim server will provide services that can generate realistic network traffic.

Possible services include:

* SSH
* HTTP
* DNS-related testing services
* Basic Linux networking services

This machine will remain inside the controlled laboratory.

---

# Development Phases

The project is divided into several stages.

---

# Phase 1 — Networking Fundamentals

Before configuring Suricata, the project begins with networking fundamentals.

Topics include:

```text
IP addresses
        |
        v
Subnetting
        |
        v
Ports
        |
        v
TCP / UDP
        |
        v
ICMP
        |
        v
Routing
        |
        v
Application protocols
```

Practical exercises will include:

```bash
ip addr
ip route
ping
traceroute
ss
```

The purpose is to understand what network traffic Suricata will later inspect.

---

# Phase 2 — Linux Fundamentals

The second phase focuses on Linux administration.

Important skills include:

* Installing packages
* Editing configuration files
* Managing services
* Reading logs
* Monitoring processes
* Configuring interfaces
* Navigating the filesystem

Example commands:

```bash
sudo apt update
sudo apt install <package>

sudo systemctl status <service>

journalctl

tail -f <logfile>
```

---

# Phase 3 — Virtual Security Laboratory

The project environment will be created using virtualization software such as:

* VMware
* VirtualBox

The initial laboratory may use a single isolated network:

```text
192.168.56.0/24
```

Example:

```text
Kali Linux
192.168.56.10

Ubuntu / Suricata
192.168.56.20

Victim
192.168.56.30
```

The exact addresses may change during implementation.

---

# Phase 4 — Packet Analysis

Before using Suricata, network packets will be studied with Wireshark and/or tcpdump.

Traffic that will be inspected includes:

* ICMP
* TCP
* UDP
* DNS
* HTTP
* SSH

For example:

```text
Kali
 |
 | ICMP Echo Request
 v
Victim
 |
 | ICMP Echo Reply
 v
Kali
```

TCP connections will also be studied.

```text
Client                Server
  |                     |
  | ------- SYN ------> |
  | <---- SYN-ACK ----- |
  | ------- ACK ------> |
  |                     |
```

This provides the foundation for understanding what Suricata sees on the network.

---

# Phase 5 — Suricata Installation

Suricata will then be installed on the Ubuntu security machine.

The installation phase will include:

* Installing Suricata
* Confirming the installed version
* Starting the Suricata service
* Identifying network interfaces
* Reviewing configuration directories
* Testing the configuration

Important files include:

```text
/etc/suricata/suricata.yaml
```

and:

```text
/var/log/suricata/
```

---

# Phase 6 — Suricata Configuration

The main configuration file will be studied and modified.

Important parameters include:

* Network interfaces
* `HOME_NET`
* `EXTERNAL_NET`
* Rule paths
* Logging settings
* EVE JSON logging
* Packet capture configuration
* IPS-related configuration

A major concept is the protected network.

For example:

```text
HOME_NET
```

represents the network Suricata considers protected.

---

# Phase 7 — Initial IDS Testing

Suricata will initially operate as an IDS.

The objective is to confirm that:

```text
Traffic
   |
   v
Suricata
   |
   v
Rule match
   |
   v
Alert
```

The first tests will be intentionally simple.

Examples:

* ICMP traffic
* Basic Nmap scanning
* TCP connection attempts

The generated alerts will then be located in Suricata logs.

---

# Phase 8 — Suricata Rule Language

Suricata uses rules to describe network behavior that should generate alerts or trigger preventive actions.

A simplified rule structure looks like:

```text
action protocol source source_port -> destination destination_port (options)
```

Example conceptual structure:

```text
alert tcp any any -> $HOME_NET 80 (...)
```

The project will study important rule fields including:

* `alert`
* `drop`
* Protocol
* Source IP
* Source port
* Destination IP
* Destination port
* `msg`
* `content`
* `flow`
* `sid`
* `rev`
* Thresholding

---

# Phase 9 — Custom Detection Rules

A major component of the project will be the creation of custom rules.

The goal is not only to use existing rulesets but also to understand how detection logic is built.

The planned process is:

```text
Observe traffic
      |
      v
Identify behavior
      |
      v
Create rule
      |
      v
Test rule
      |
      v
Analyze alerts
      |
      v
Tune rule
```

Custom rules may be developed for selected traffic patterns used inside the laboratory.

Each rule will be documented with:

* Objective
* Rule syntax
* Rule explanation
* Test methodology
* Detection result
* Problems encountered
* Final tuned version

---

# Phase 10 — Controlled Attack Scenarios

Several network-security scenarios will be tested.

The final scenarios may change as the project develops.

Planned examples include:

## Scenario 1 — ICMP Reconnaissance

Objective:

Understand basic host discovery traffic and determine how Suricata observes ICMP communication.

---

## Scenario 2 — TCP SYN Scan

Objective:

Generate controlled port-scanning traffic and analyze Suricata detection.

Tool:

```text
Nmap
```

This scenario will also reinforce understanding of TCP SYN behavior.

---

## Scenario 3 — Service Enumeration

Objective:

Generate service-detection traffic against the laboratory victim and analyze Suricata alerts.

Possible tool:

```text
Nmap service detection
```

---

## Scenario 4 — Repeated SSH Authentication Activity

Objective:

Generate repeated authentication attempts against the laboratory SSH service and investigate whether threshold-based detection can identify abnormal behavior.

---

## Scenario 5 — Suspicious HTTP Traffic

Objective:

Generate selected HTTP requests against a test web server and study application-layer detection.

---

## Additional Scenarios

Depending on available time, the project may also investigate:

* DNS anomalies
* Connection-rate anomalies
* Additional TCP scanning patterns
* Selected protocol anomalies

---

# Phase 11 — Log Analysis

Suricata produces structured JSON logs through:

```text
eve.json
```

These logs may contain fields such as:

```text
timestamp
event_type
src_ip
src_port
dest_ip
dest_port
proto
alert
signature
severity
```

The project will analyze this data using tools such as:

```text
jq
Python
Node.js
```

---

# Example Data Pipeline

```text
Network traffic
      |
      v
   Suricata
      |
      v
   eve.json
      |
      v
 Log Parser
      |
      v
Processed Dataset
      |
      v
Web Dashboard
```

---

# Phase 12 — IDS Evaluation

Before enabling prevention, detection performance will be evaluated.

For every scenario, information such as the following will be collected:

| Metric          | Description                        |
| --------------- | ---------------------------------- |
| Detection       | Whether Suricata detected the test |
| Rule            | Which rule generated the alert     |
| Alerts          | Number of generated alerts         |
| Severity        | Alert severity                     |
| False positives | Incorrect alerts generated         |
| Source          | Source of the traffic              |
| Destination     | Target host/service                |
| Protocol        | Network protocol involved          |

A final evaluation table may resemble:

| Scenario            | Detected | Alerts | False Positives |
| ------------------- | -------: | -----: | --------------: |
| ICMP Reconnaissance |      TBD |    TBD |             TBD |
| SYN Scan            |      TBD |    TBD |             TBD |
| Service Enumeration |      TBD |    TBD |             TBD |
| SSH Scenario        |      TBD |    TBD |             TBD |
| HTTP Scenario       |      TBD |    TBD |             TBD |

Values will only be added after real experiments are performed.

---

# Phase 13 — Rule Tuning

Detection rules will be evaluated and improved.

For example:

```text
Initial Rule
      |
      v
Too many alerts
      |
      v
Analyze false positives
      |
      v
Modify conditions
      |
      v
Retest
      |
      v
Improved Rule
```

Possible improvements may include:

* Source restrictions
* Destination restrictions
* Protocol conditions
* Content matching
* Connection state
* Thresholds
* Rate detection

The objective is to reduce unnecessary alerts while keeping useful detections.

---

# Phase 14 — IPS Configuration

After stable IDS detection is achieved, Suricata will be configured in IPS mode.

The objective is to move from:

```text
Attack
  |
  v
Detection
  |
  v
Alert
```

to:

```text
Attack
  |
  v
Detection
  |
  v
DROP
  |
  v
Traffic blocked
```

Selected rules will use preventive actions instead of alert-only behavior.

---

# IDS vs IPS Experimental Comparison

The project will compare identical traffic in both configurations.

Example:

| Scenario      | IDS Detect | IDS Block | IPS Detect | IPS Block |
| ------------- | ---------: | --------: | ---------: | --------: |
| SYN Scan      |        TBD |        No |        TBD |       TBD |
| SSH Scenario  |        TBD |        No |        TBD |       TBD |
| HTTP Scenario |        TBD |        No |        TBD |       TBD |

This comparison will demonstrate the practical difference between intrusion detection and intrusion prevention.

---

# Phase 15 — Security Dashboard

A graphical interface will be developed to visualize Suricata events.

The current proposed technology stack is:

```text
Next.js
Tailwind CSS
Recharts
JavaScript / TypeScript
```

The exact stack may evolve during development.

The dashboard will consume sanitized data generated from real Suricata logs.

---

# Dashboard Features

Possible dashboard metrics include:

## Overview

```text
Total Alerts

Blocked Events

High Severity Alerts

Monitored Hosts
```

---

## Alerts Over Time

A timeline showing the number of alerts generated throughout the tests.

---

## Attack Categories

Distribution of detected security-event categories.

---

## Alert Severity

Example:

```text
High
Medium
Low
```

---

## Source Analysis

Display the most active source IP addresses inside the laboratory.

---

## Target Analysis

Display:

* Most targeted hosts
* Most targeted ports
* Most commonly observed services

---

## Security Event Table

Example:

| Time | Source | Destination | Protocol | Signature | Severity |
| ---- | ------ | ----------- | -------- | --------- | -------- |
| TBD  | TBD    | TBD         | TBD      | TBD       | TBD      |

The dashboard will use real results after the experiments are completed.

---

# Project Website

In addition to the security dashboard, the project will include complete web-based documentation.

Planned website structure:

```text
Home
│
├── Introduction
│
├── State of the Art
│
├── Networking Fundamentals
│
├── IDS vs IPS
│
├── Suricata
│
├── Lab Architecture
│
├── Installation
│
├── Configuration
│
├── Detection Rules
│
├── Attack Scenarios
│
├── IPS Testing
│
├── Log Analysis
│
├── Results
│
├── Security Dashboard
│
├── Demo
│
├── Our Contribution
│
├── Conclusion
│
└── References
```

---

# Repository Structure

The repository is expected to evolve toward a structure similar to:

```text
suricata-ips-lab/
│
├── README.md
│
├── docs/
│   ├── networking/
│   ├── suricata/
│   ├── architecture/
│   ├── experiments/
│   └── results/
│
├── lab/
│   ├── network/
│   ├── configs/
│   └── setup/
│
├── suricata/
│   ├── suricata.yaml
│   ├── rules/
│   │   ├── custom.rules
│   │   └── README.md
│   └── examples/
│
├── attacks/
│   ├── icmp/
│   ├── nmap/
│   ├── ssh/
│   └── http/
│
├── logs/
│   ├── samples/
│   └── sanitized/
│
├── analysis/
│   ├── scripts/
│   ├── datasets/
│   └── results/
│
├── dashboard/
│   └── web-application/
│
├── screenshots/
│
├── diagrams/
│
└── demo/
```

The structure may change as the implementation progresses.

---

# Experimental Methodology

Each security scenario will follow a repeatable methodology.

```text
1. Prepare laboratory
        |
        v
2. Start Suricata
        |
        v
3. Generate controlled traffic
        |
        v
4. Capture network traffic
        |
        v
5. Collect Suricata alerts
        |
        v
6. Analyze eve.json
        |
        v
7. Record results
        |
        v
8. Modify rule if necessary
        |
        v
9. Repeat test
        |
        v
10. Compare results
```

This approach allows the project to evaluate Suricata systematically instead of relying only on individual demonstrations.

---

# Evaluation Metrics

Possible metrics include:

* Detection success
* Blocking success
* Number of alerts
* False positives
* False negatives
* Rule effectiveness
* Alert severity
* Events by protocol
* Events by destination port
* Events over time

Additional system-performance measurements may be included if time allows.

Examples:

* CPU usage
* Memory usage
* Packet-processing statistics

---

# Own Contribution

The project aims to go beyond simply installing Suricata.

Our contribution is expected to include:

* Designing the virtual network laboratory
* Selecting meaningful detection scenarios
* Creating custom Suricata rules
* Tuning detection rules
* Comparing IDS and IPS behavior
* Collecting experimental security data
* Analyzing `eve.json`
* Transforming logs into structured datasets
* Building a graphical security dashboard
* Evaluating the effectiveness of different detection configurations

---

# Technologies

The project is expected to use several technologies.

## Security

```text
Suricata
Nmap
Wireshark
tcpdump
```

## Operating Systems

```text
Ubuntu Linux
Kali Linux
```

## Data Processing

Possible tools:

```text
jq
Python
Node.js
```

## Web

Proposed stack:

```text
Next.js
TypeScript
Tailwind CSS
Recharts
```

## Virtualization

```text
VMware
or
VirtualBox
```

---

# Project Roadmap

## Stage 1 — Foundations

* [ ] Learn basic networking
* [ ] Learn TCP/IP
* [ ] Learn common protocols
* [ ] Learn Linux basics
* [ ] Learn packet analysis

---

## Stage 2 — Laboratory

* [ ] Install virtualization software
* [ ] Create Kali Linux VM
* [ ] Create Ubuntu Suricata VM
* [ ] Create victim VM
* [ ] Configure isolated networking
* [ ] Verify VM connectivity

---

## Stage 3 — Suricata IDS

* [ ] Install Suricata
* [ ] Understand `suricata.yaml`
* [ ] Configure `HOME_NET`
* [ ] Configure logging
* [ ] Enable rule sources
* [ ] Capture traffic
* [ ] Generate first alert
* [ ] Analyze `eve.json`

---

## Stage 4 — Detection Engineering

* [ ] Learn Suricata rule syntax
* [ ] Create first custom rule
* [ ] Test custom rule
* [ ] Create additional custom rules
* [ ] Study false positives
* [ ] Tune detection rules

---

## Stage 5 — Attack Scenarios

* [ ] ICMP reconnaissance test
* [ ] TCP SYN scan
* [ ] Service enumeration
* [ ] SSH-related scenario
* [ ] HTTP scenario
* [ ] Record results

---

## Stage 6 — IPS

* [ ] Understand inline inspection
* [ ] Configure Suricata IPS
* [ ] Convert selected rules to preventive rules
* [ ] Verify blocked traffic
* [ ] Compare IDS and IPS behavior

---

## Stage 7 — Data Analysis

* [ ] Collect experiment logs
* [ ] Sanitize logs
* [ ] Parse `eve.json`
* [ ] Build datasets
* [ ] Calculate security metrics
* [ ] Generate result tables

---

## Stage 8 — Dashboard

* [ ] Create dashboard layout
* [ ] Import processed Suricata data
* [ ] Display alert statistics
* [ ] Display attack categories
* [ ] Display severity information
* [ ] Display event timeline
* [ ] Display detailed event table

---

## Stage 9 — Documentation

* [ ] Introduction
* [ ] State of the art
* [ ] Suricata explanation
* [ ] Architecture
* [ ] Installation process
* [ ] Configuration
* [ ] Rule explanation
* [ ] Attack scenarios
* [ ] Experimental methodology
* [ ] Results
* [ ] Own contribution
* [ ] Conclusion
* [ ] References

---

## Stage 10 — Final Demonstration

* [ ] Record architecture overview
* [ ] Demonstrate Suricata running
* [ ] Generate controlled test traffic
* [ ] Show Suricata detection
* [ ] Show event log
* [ ] Demonstrate IPS blocking
* [ ] Show dashboard
* [ ] Prepare final presentation

---

# Expected Final Result

At the end of the project, the laboratory should demonstrate the following complete workflow:

```text
                    ATTACKER
                   Kali Linux
                       |
                       |
                  Test Traffic
                       |
                       v
              +----------------+
              |                |
              |    Suricata    |
              |    IDS / IPS   |
              |                |
              +-------+--------+
                      |
          +-----------+-----------+
          |                       |
          v                       v
      Detection                Prevention
          |                       |
          v                       v
        Alert                   Drop
          |
          v
       eve.json
          |
          v
     Log Processing
          |
          v
       Dataset
          |
          v
+--------------------------+
|                          |
|   Security Dashboard     |
|                          |
| Alerts                   |
| Attack Types             |
| Severity                 |
| Timeline                 |
| Source / Destination     |
| Detection Results        |
|                          |
+--------------------------+
```

---

# Safety and Ethical Scope

All security testing performed in this project must be conducted only against:

* Systems owned by the project team
* Virtual machines created specifically for the laboratory
* Environments where explicit authorization exists

The project is intended for educational and defensive cybersecurity purposes.

Testing techniques should not be performed against third-party systems without authorization.

---

# Current Status

```text
Project selected:        Yes
Topic approved:          Pending / To be confirmed
Networking foundations:  In progress
Laboratory setup:        Not started
Suricata installation:   Not started
IDS configuration:       Not started
Custom rules:            Not started
Attack scenarios:        Not started
IPS configuration:       Not started
Log analysis:            Not started
Dashboard:               Not started
Website:                 Not started
Final report/demo:        Not started
```

---

# Project Team

This project is being completed by me (Mohammed Alahyani) and Mouad Hassari as part of the Fundamentals of Security in Communications course

---

# Course

**Course:** Fundamentals of Security in Communications
**Project:** Advanced Configuration of the Suricata IPS
**University:** VŠB – Technical University of Ostrava
**Faculty:** Faculty of Electrical Engineering and Computer Science
**Academic Year:** 2026/2027

---

# Disclaimer

This repository is intended exclusively for educational cybersecurity research and experimentation in authorized environments.

No content in this project should be used to test, scan, attack, interfere with, or access systems without explicit permission.

## Repository Organization

| Directory | Purpose |
|---|---|
| `docs/` | Project documentation and laboratory setup |
| `docs/topology/` | Network architecture and addressing plan |
| `config/` | Reviewed laboratory configurations |
| `rules/` | Custom Suricata detection rules |
| `scenarios/` | Reproducible security testing scenarios |
| `captures/` | Sanitized network packet captures |
| `evidence/` | Experimental results and supporting evidence |
| `metrics/` | Detection and performance measurements |
| `dashboard/` | Monitoring dashboard implementation |
| `website/` | Project presentation website |

### Documentation and Reproducibility

- [Network topology](docs/topology/README.md)
- [Network diagram](docs/topology/network-diagram.md)
- [Experiment template](scenarios/TEMPLATE.md)
- [Evidence collection checklist](docs/evidence-checklist.md)

### Collaboration

Each team member works on their assigned issues using
dedicated Git branches.

Contributions are integrated through pull requests and
teammate verification.

All evidence must be reviewed and sanitized before being
committed to the repository.