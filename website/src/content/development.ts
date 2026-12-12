import type { Section } from "./report";
import { markerUri, normalUri, timeoutSeconds } from "@/data/environments";
import { parserReview, selectiveEnforcement, sshReplayLimitation, supplementalRecovery, tuningResult } from "@/data/reviewed-findings";
import { fraction, latencyDifference, matched } from "@/lib/metrics";

const { IDS, IPS } = matched.modes;

export const development: Section[] = [
  {
    id: "conception", title: "Conception and objectives",
    paragraphs: [
      "A packet filter can permit traffic to an HTTP service without evaluating the URI inside a request. We wanted to find out what changes when a network inspection engine moves from passive observation to inline enforcement and whether an ordinary request can still reach the service.",
      "We chose Suricata because one engine can inspect traffic in IDS and IPS placements and record structured EVE events. Our method was to establish a reachable baseline, match a known harmless marker in passive mode, enforce the same kind of match inline, and compare client outcomes with sensor and server records.",
      "We expected the passive engine to log the marker, the inline engine to stop its delivery, and the benign control to succeed in both modes. An isolated network let us control the path, reset configurations and keep testing inside systems we owned.",
    ], cites: [1, 2, 4, 14],
  },
  {
    id: "virtual-machines", title: "Building the virtual laboratory",
    paragraphs: [
      "We started with two guests in VMware Workstation. The host ran the hypervisor, which provided each guest with virtual CPU, memory, storage and network adapters. The virtual adapters allowed us to change connectivity without changing the physical host network.",
      "Kali Linux served as the controlled client. Its networking tools made it suitable for generating known requests and checking their behavior. The Ubuntu victim provided a stable Linux endpoint for SSH and HTTP, with a service manager for repeatable startup and journal inspection.",
      "A snapshot can preserve a recoverable VM state before a network or service change. Configuration copies provide a separate way to restore individual settings and compare revisions. The available record establishes the guest roles. Exact resource allocations, guest versions and snapshot history are unspecified.",
    ], cites: [17, 18],
  },
  {
    id: "foundation", title: "Connecting the two guests",
    paragraphs: [
      "The initial design attached the Kali and Ubuntu guests to one isolated VMware LAN Segment. The guests could communicate directly on a shared private IPv4 subnet. A static IP gives each endpoint a repeatable address. The subnet mask lets the guest determine which destinations are reachable directly.",
      "A VMware NAT adapter can give a guest outbound access through the host. We disconnected external connectivity during isolated testing so the experimental path remained confined to the virtual network. Persistent guest settings keep addressing stable after restart. On Ubuntu, Netplan can declare static addresses and routes in YAML.",
      "ICMP echo and the local route table were the initial checks for reachability and path selection. Those checks establish basic network connectivity. The later HTTP experiments also check whether an application actually receives a request. The diagram shows the original design. The supplied IP values apply to the later routed topology.",
    ], accessory: "initial-topology", cites: [17, 19],
  },
  {
    id: "services", title: "Deploying SSH and HTTP",
    paragraphs: [
      "We used SSH on TCP port 22 for administration of the Ubuntu victim and HTTP on TCP port 80 for a predictable application workload. A listening service accepts connections on its configured address and port. The client can then establish a TCP connection and exchange application messages.",
      "We used the service manager to check runtime state and persistent startup. Service enablement checks whether a unit participates in boot. An active unit indicates current state. An end-to-end availability check also needs a client connection or HTTP response.",
      "The reviewed victim log shows successful HTTP responses for the ordinary request in the later matched runs. Its predictable URI and response gave us a control to repeat when the network path and inspection policy changed. The SSH service had a separate management role.",
    ], accessory: "endpoint-checks", cites: [18, 20, 23],
  },
  {
    id: "baseline", title: "Establishing normal traffic",
    paragraphs: [
      "The two-machine baseline made it possible to reason about how ordinary traffic should look before adding a sensor. ICMP echo tests reachability. TCP typically establishes a connection through SYN, SYN-ACK and ACK. SSH sessions and cleartext HTTP requests then exercise distinct application protocols.",
      "For packet-level review, tcpdump can capture packets and Wireshark can decode captures. The analyst can compare source and destination addresses, ports, protocol and direction. A flow groups related traffic, typically using the address and port pairs plus the transport protocol. Protocol and connection context help distinguish a normal retry from an observation worth investigating.",
      "A controlled scan can characterize service exposure in an authorized lab. An open port accepts connections, a closed port is reachable without a listening service, and a filtered result reflects insufficient response to determine its state. The earlier packet captures and scan measurements are unavailable. The verified evidence includes legitimate HTTP outcomes from the later matched series.",
    ], cites: [21, 22, 23, 24],
  },
  {
    id: "sensor", title: "Putting a sensor in the path",
    paragraphs: [
      "A direct client-to-victim link let the endpoints talk without a separate observation point. We added an Ubuntu Suricata sensor and placed its interfaces on separate LAN Segments. Kali sends traffic for the protected subnet through the sensor. The victim routes replies through the sensor’s other interface.",
      "IPv4 forwarding lets the sensor route packets between the segments. Consistent forward and return routes preserve a symmetric inspection path. A direct link between the two guests would give test traffic another route around the sensor, which would undermine the comparison.",
      "Mohamed’s supplied configuration exports verify the two connected routes, both interface addresses and enabled IPv4 forwarding. Establishing this routed path made it possible to change capture and enforcement modes while retaining the same client and victim.",
    ], accessory: "routed-topology", cites: [7, 19],
  },
  {
    id: "ids", title: "Deploying Suricata as an IDS",
    paragraphs: [
      "Mohamed’s version export identifies Suricata 7.0.3. We configured the engine with YAML and used AF_PACKET on ens33, the Kali-facing interface. The engine captures traffic, tracks flow state, parses application data, evaluates signatures and emits events.",
      "HOME_NET describes the protected subnet and EXTERNAL_NET is its complement in this configuration. Together they constrain rule direction and scope. The configuration names a local rules file. Emerging Threats Open is a standard rule source supported by Suricata-Update. The exact upstream rule manifest for the original installation is unspecified.",
      "The service definition records the passive capture mode. Configuration validation checks whether the engine can load its settings and rules. Service startup and EVE logging then let a known request verify that the running sensor sees the expected traffic. The initial local marker alerts establish this detection baseline.",
    ], accessory: "ids-configuration", cites: [4, 5, 25, 26],
  },
  {
    id: "rules", title: "Engineering and tuning detection",
    paragraphs: [
      "We narrowed the detection rule to an established HTTP flow toward the protected server and a harmless string in the URI. The header defines the action, protocol, endpoints, direction and port. Options select the flow and buffer, match content and identify the signature with a SID and revision.",
      "The supplied allowed alerts show the custom marker matched. The documented HTTP detection work also matched a URI-encoded form using the normalized HTTP URI buffer. Mouad used labeled scan and benign captures to evaluate rule changes. " + tuningResult,
      "The offline rule-management procedure reused local rule material. It recorded unchanged hashes, an empty duplicate SID check, configuration validation exit 0 and matching regression alerts. It did not download newer signatures. These checks gave us a detection rule we could carry into inline enforcement.",
    ], accessory: "rules", cites: [3, 5, 16, 27],
  },
  {
    id: "inline", title: "Moving from detection to prevention",
    paragraphs: [
      "A passive alert leaves delivery to the existing network path. To make Suricata’s decision affect delivery, we used Linux Netfilter and nftables to send selected forwarded packets to a userspace NFQUEUE listener. Suricata inspects queue 0 and returns a verdict. Accepted traffic continues through the remaining path. A drop stops delivery.",
      "Mohamed’s configured and live nftables snapshots show both directions of forwarded HTTP on TCP port 80 between Kali and the victim. SSH and sensor-originated requests are outside these queue rules. The inline service override selects queue 0. As in the passive tests, ordinary HTTP provides an availability control.",
      "The reviewed rule and blocked alerts support selective marker enforcement. The supplied service snapshot retains both the passive startup definition and its inline override. A rollback would restore a matching service startup mode and firewall policy and repeat the availability and marker controls. Comprehensive rollback testing remains unverified.",
      selectiveEnforcement + " The scan policy and its control outcomes are evaluated separately from Mohamed’s matched HTTP comparison.",
    ], accessory: "topology", cites: [2, 6, 20],
  },
  {
    id: "recovery", title: "Making the configuration persistent",
    paragraphs: [
      "An inline sensor also needs to survive startup and reboot. The supplied files show the persistent nftables policy and systemd drop-ins that select the queue listener and order Suricata after nftables. IPv4 forwarding needs persistent configuration as well. A live sysctl value verifies the current state, while a reboot observation checks whether it returns after startup.",
      "Service ordering and queue readiness are separate checks. In this lab, queue bypass permits packets selected for the queue when no listener is attached, subject to the remaining firewall policy. This is a fail-open choice for that condition. A fail-closed policy favors keeping traffic inside inspection at the cost of potential service loss.",
      "The documented reboot observation records restored forwarding and marker blocking, with traffic passing during initialization under bypass. Supplied service snapshots corroborate the enabled and active state. A fully stopped listener, queue saturation and other failure modes require independent evidence.",
      supplementalRecovery + " The supplementary reboot figure describes passive IDS recovery in Mouad’s reported run.",
    ], accessory: "service-configuration", cites: [2, 6, 7, 20],
  },
  {
    id: "evaluation", title: "Evaluating the completed path",
    paragraphs: [
      "Mohamed’s matched comparison sent five legitimate and three marker requests per mode. The same client, destination and URI inputs were used. Client and server records were aligned with sensor events by mode, time, endpoints and signature. A sensor-originated attempt was excluded because it bypassed the selected forwarding path.",
      "The reviewed series records detection at " + fraction(IDS.detected) + " in IDS and " + fraction(IPS.detected) + " in IPS, IPS prevention at " + fraction(IPS.prevented) +
        ", and legitimate HTTP success at " + fraction(IDS.legitimate) + " per mode. The mean legitimate latency difference was " + latencyDifference(matched)?.toFixed(2) + " ms. Small samples and VM scheduling limit performance inference.",
      "Mouad’s EVE parser and metrics pipeline passed " + parserReview.tests.total + " offline Python tests. The reviewed VM extracts contain " + parserReview.vmExtracts.ids +
        " IDS and " + parserReview.vmExtracts.ips + " IPS records. The project authors report zero malformed records in a separate full VM run of " +
        parserReview.fullRunReported.ids + " IDS and " + parserReview.fullRunReported.ips + " IPS records. " + sshReplayLimitation,
      "The project’s pooled results report 4/4 targeted detections and 6/6 legitimate HTTP requests per mode. They retain team attribution and appear separately from Mohamed’s verified matched series.",
    ], accessory: "matched-summary", cites: [4, 14],
  },
  {
    id: "final-system", title: "The final implemented system",
    paragraphs: [
      "Kali generates a legitimate or marked HTTP request and routes it toward the sensor. Linux forwards the packet and the firewall selects the documented HTTP flow. Suricata evaluates the application data against the configured rules. A legitimate packet can reach Ubuntu, while the match configured to drop stops at the inline sensor.",
      "Suricata writes matching events to EVE. Comparing those events with the client response and the server receipt connects what the engine decided with what the application experienced. The practical demonstration models the two policy outcomes locally in the browser.",
    ], accessory: "packet-lifecycle", cites: [2, 4, 6],
  },
  {
    id: "contributions", title: "Contributions and lessons",
    paragraphs: [
      "Mohamed built the routed sensor, engineered the HTTP rules, managed offline rules, configured selective inline inspection and recovery, and collected the matched HTTP series. Mouad contributed tuning, scan and service checks, replay, EVE normalization and metrics. The comparison and academic interpretation were shared.",
      "The strongest design choices were to control the network path, keep an ordinary service request as a control and correlate several observations. The main challenges were service startup, deciding how narrowly to enforce, and keeping two sets of experiments distinct. Mohamed’s dashboard prototype was reachable in the lab. Its live data integration and filter accuracy remain unvalidated.",
    ],
  },
  {
    id: "conclusion", title: "Objectives and next questions",
    paragraphs: [
      "The project achieved a controlled demonstration of detection, selective prevention, legitimate HTTP delivery and documented recovery. The results apply to the recorded isolated cleartext workload. Broader claims would require larger and more varied workloads, stronger ground truth, a controlled latency benchmark and explicit failure testing.",
      "The conclusion, evaluation and references chapters connect the final results to the project’s original objectives and the technical literature.",
    ], cites: [1, 14],
  },
];

export const evaluationInputs =
  "Five legitimate GET requests per mode used " + normalUri + ". Three marked requests per mode used " + markerUri +
  ". The client waited up to " + timeoutSeconds + " seconds for each request.";
