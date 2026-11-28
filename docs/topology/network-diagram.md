# Network Diagram

```mermaid
flowchart LR
    K["Kali Attacker<br/>192.168.56.10"]
    S["Suricata Sensor<br/>ens37: 192.168.56.20<br/>ens38: 192.168.57.20"]
    V["Ubuntu Victim<br/>192.168.57.30"]
    L["EVE JSON Logs"]

    K <-->|suricata-lab| S
    S <-->|suricata-victim| V
    S -->|IDS events| L
```
