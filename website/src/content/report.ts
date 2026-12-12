import { development } from "./development";
import { parserReview, selectiveEnforcement, sshReplayLimitation, supplementalRecovery, tuningResult } from "@/data/reviewed-findings";

export type Section = {
  id: string;
  title: string;
  paragraphs: string[];
  cites?: number[];
  accessory?: string;
};

export const report: Record<string, { title: string; lead: string; sections: Section[] }> = {
  introduction: {
    title: "Introduction",
    lead: "This project studies the difference between observing a detection and enforcing a decision on an isolated network path.",
    sections: [
      { id: "problem", title: "Problem and motivation", paragraphs: [
        "A network firewall can allow a connection to an HTTP service while leaving the contents of the request unexamined. Inspection at the application layer can add context by checking protocol fields such as the URI.",
        "A passive intrusion detection system (IDS) observes traffic and can generate an alert. An inline intrusion prevention system (IPS) sits in the delivery path and can enforce a blocking decision. Placing an engine inline also introduces availability and recovery requirements.",
      ], cites: [1, 10] },
      { id: "objectives", title: "Research objectives", paragraphs: [
        "Build a routed and isolated lab. Configure Suricata with local signatures and structured logging. Compare alerting and blocking on a matched cleartext HTTP workload, then examine the operational cost of putting the sensor inline.",
        "Test selective enforcement with benign controls and evaluate startup, persistence and recovery. Trace each conclusion back to its dataset and evidence status.",
      ] },
      { id: "scope", title: "Scope and authorization", paragraphs: [
        "We started with two owned virtual machines on an isolated segment, then split the network into two segments around a dedicated sensor. This let us control the route and compare passive and inline policies without sending test traffic to external systems.",
        "We selected Suricata because its rule engine supports both modes and its EVE format supports event correlation. We expected a passive alert with delivery, inline blocking for the same marker and successful delivery of ordinary HTTP in both modes. The matched comparison uses Mohamed’s recorded Suricata 7.0.3 context. Mouad used the shared VM setup and his own test records.",
      ], cites: [2, 4] },
    ],
  },
  "state-of-the-art": {
    title: "State of the art",
    lead: "Firewalls, inline IPS and monitoring tools cover different parts of a network defense design.",
    sections: [
      { id: "comparison", title: "Control and visibility", paragraphs: [
        "Compare tools by traffic placement, the fields they inspect, what can change delivery, and the records that remain for investigation.",
      ], accessory: "comparison" },
      { id: "constraints", title: "Encryption, tuning and cost", paragraphs: [
        "Encrypted payloads limit inspection where authorized plaintext visibility is unavailable. Flow and handshake metadata can still support investigation, subject to the protocol and deployment.",
        "Signature policies depend on rule quality and context. Behavioral controls need representative baselines. Both can generate noise, and the costs of an incorrect drop are higher on critical services. Benchmark with a documented workload, ground truth, repeated trials and stable instrumentation.",
      ], cites: [1, 13, 14] },
    ],
  },
  technology: {
    title: "Suricata technology",
    lead: "The same inspection engine can produce an alert on a passive interface or issue a verdict on queued traffic.",
    sections: [
      { id: "engine", title: "Stateful application inspection", paragraphs: [
        "Suricata tracks flows and parses application protocols. An established, to-server HTTP match can inspect the parsed request URI rather than relying on a string found in one packet. The http.uri buffer holds a normalized URI, while http.uri.raw exposes the raw form. The selected buffer controls what the rule sees.",
        "The protected subnet is HOME_NET (192.168.57.0/24). EXTERNAL_NET is set to !$HOME_NET. These variables express rule scope and require the traffic to traverse the selected inspection path.",
      ], cites: [3] },
      { id: "signature", title: "Rule anatomy", paragraphs: [
        "The header specifies action, protocol, endpoints, direction and port. The options set the alert message, flow direction, application buffer and literal marker. SID identifies the signature and rev tracks its revision.",
        "An alert records the matching event. A drop in inline mode applies a blocking verdict. A timeout describes a client outcome. Correlate it with an event action before attributing prevention. Neither an alert nor a timeout establishes compromise.",
      ], accessory: "rules", cites: [2, 3, 16] },
      { id: "packet-flow", title: "From capture to verdict", paragraphs: [
        "In the passive phase AF_PACKET observes packets on ens33. In the inline phase an nftables forwarding rule selects the two directions of forwarded HTTP and sends them to NFQUEUE 0. Suricata returns an allow or drop verdict.",
        "Queue bypass permits matching packets when no userspace listener is attached, subject to the rest of the firewall. Other failure modes require independent tests. A fail-closed design instead prioritizes enforcement at the cost of possible loss of connectivity.",
      ], accessory: "topology", cites: [2, 6, 7] },
      { id: "operations", title: "Events and rule lifecycle", paragraphs: [
        "EVE JSON carries events such as alerts and protocol metadata. Within a bounded test window, correlate timestamps, endpoint pairs, event type, SID and action with client records. Preserve malformed input and report skipped lines separately.",
        "Maintain a versioned ruleset, validate before loading and repeat known good and known matching controls. Suricata-Update manages rule sources and local rule output.",
      ], cites: [4, 5] },
    ],
  },
  architecture: {
    title: "System architecture",
    lead: "Compare the original two-VM network, the routed sensor, passive observation and selective inline inspection.",
    sections: [
      { id: "topology", title: "How the architecture evolved", paragraphs: [
        "The initial design connected Kali directly to the Ubuntu victim on one isolated segment. Introducing the dual-interface sensor split that link into two segments, making the sensor the point where traffic crosses between networks.",
        "Kali routes the victim subnet through the sensor’s ens33 address. The victim routes return traffic through ens37. IPv4 forwarding on the sensor connects the two segments.",
        "In the passive phase, the engine observes traffic through AF_PACKET on ens33. In the inline phase, NFQUEUE 0 covers both directions of forwarded HTTP on TCP port 80. SSH and sensor-originated requests are outside those queue rules.",
      ], accessory: "architecture-evolution", cites: [2, 6, 7, 17] },
      { id: "packet-lifecycle", title: "From request to evidence", paragraphs: [
        "The final architecture connects the routing path, rule engine and evidence pipeline. Client output shows the outcome at the request origin, EVE shows the sensor decision and the server log shows whether the application received the request.",
      ], accessory: "packet-lifecycle", cites: [2, 4] },
      { id: "environments", title: "Shared VM setup and sensor versions", paragraphs: [
        "Both authors used the VMware VM setup. Mohamed’s exports document the layout shown above. Mouad’s Suricata 8.0.3 version appears in the repository’s validation output. Each author’s test records retain their own provenance.",
      ], accessory: "environments" },
    ],
  },
  implementation: {
    title: "Project development",
    lead: "From two isolated virtual machines to a routed Suricata sensor, selective enforcement, and a measured comparison of the two modes.",
    sections: development,
  },
  "detection-prevention": {
    title: "Detection and prevention",
    lead: "How the project developed a known HTTP signature, moved its decision into the forwarding path and checked legitimate delivery.",
    sections: [
      { id: "engineering", title: "Building a reliable match", paragraphs: [
        "The initial alert-only rule provided a controlled positive case. Inspection of an established request limited the rule to the intended direction, while the normalized HTTP URI buffer let the engine recognize the documented original and encoded forms of the same harmless marker.",
        "Rule tuning depends on both representative controls and intended matches. Thresholds can limit the frequency of alerts or require repeated matches, depending on the option. A reduction in alert count alone cannot show whether tuning reduced false positives or hid expected detections.",
      ], accessory: "rules", cites: [3, 16, 27] },
      { id: "change-control", title: "Rule changes and validation", paragraphs: [
        "Keep separate versions of the rules, engine configuration and firewall policy so a change can be reviewed and reversed together. A syntax and configuration check validates the load. A known alert and an ordinary request provide a behavioral regression check.",
        "The documented offline rule update used local input. The ruleset hashes stayed unchanged, configuration validation succeeded and the expected marker generated an alert. The workflow exercised local rule handling without acquiring a newer signature feed.",
      ], accessory: "offline-command", cites: [5] },
      { id: "decision", title: "From alert to verdict", paragraphs: [
        "In passive mode, Linux forwards the traffic while Suricata examines it through AF_PACKET. Inline, nftables sends matching forwarded HTTP packets to NFQUEUE 0. Suricata evaluates the flow in userspace and issues the verdict. A drop silently discards matching packets, while a reject action can send a reset or error response. Mohamed used drop for the marker.",
        "The queue selects traffic between the documented client and victim in both directions on TCP port 80. SSH and sensor-originated requests stay outside this queue. The acceptance control is successful delivery of an ordinary HTTP request.",
      ], accessory: "topology", cites: [2, 6, 16] },
      { id: "scan-scope", title: "Separate scan-prevention work", paragraphs: [
        selectiveEnforcement + " The scan comparison remains qualitative because its full trial denominator is unavailable.",
      ], accessory: "evaluation-link" },
    ],
  },
  reliability: {
    title: "Reliability and recovery",
    lead: "The inline path depends on persisted routing, a loaded firewall policy and a ready userspace listener.",
    sections: [
      { id: "persistence", title: "Persisting the configuration", paragraphs: [
        "The configuration needs three pieces after reboot. The operating system must restore the interfaces and routes, enable IPv4 forwarding and load the persistent nftables policy. The Suricata unit must then start in the capture mode that matches the policy.",
        "Mohamed's systemd drop-ins select queue 0 in place of the passive startup command and order Suricata after nftables. Ordering the units controls startup sequence. It does not by itself prove the queue listener is ready when the first packets arrive.",
      ], accessory: "service-configuration", cites: [6, 7, 20] },
      { id: "queue-readiness", title: "Choosing the failure behavior", paragraphs: [
        "Queue bypass permits traffic selected for the queue when no listener is connected, subject to the remaining firewall policy. This favors availability during that condition and creates a period in which matching traffic can pass without an IPS verdict.",
        "A fail-closed design favors enforcement when the listener is absent and can interrupt legitimate service. Test the specific loss of the listener, initialization timing and queue pressure separately because these conditions need not have the same behavior.",
      ], cites: [2, 6] },
      { id: "reboot", title: "What the recovery check establishes", paragraphs: [
        "The documented reboot observation records restored forwarding and marker blocking. Traffic passed during initialization with queue bypass. The supplied journal and service state exports corroborate startup and enabled and active services.",
        supplementalRecovery + " This was a passive IDS recovery observation attributed to the supplementary VM run.",
        "A planned configuration recovery uses known copies of the firewall policy, engine config and rules. After restoring them, check the selected mode and network path, then repeat ordinary HTTP and the marker comparison. The available record supports the reboot observation. A fully stopped-listener run and comprehensive rollback validation remain unverified.",
      ], accessory: "service-check", cites: [20] },
    ],
  },
  evaluation: {
    title: "Contributions and evaluation",
    lead: "The experiments support a narrow claim about selective HTTP prevention under the recorded lab configuration.",
    sections: [
      { id: "contributions", title: "Author contributions", paragraphs: [
        "Mohamed Alahyani worked on the foundation, dedicated sensor, signatures, HTTP detection and prevention, rule management, migration, persistence and recovery, the dashboard prototype and website development.",
        "Mouad Hassari established the scan detection baseline, correlated SSH alerts with host authentication records, measured rule tuning and reviewed selective prevention with legitimate service controls. " + tuningResult,
        "Mouad also implemented the EVE normalization and metrics scripts. The reviewed suite passed all " + parserReview.tests.total + " offline tests. " + sshReplayLimitation,
        "Both authors contributed to the LAB-27 comparison. Mohamed’s matched series is artifact-verified. Both authors are credited for the separate pooled team HTTP figures.",
      ] },
      { id: "opinions", title: "Author perspectives for review", paragraphs: [
        "Draft perspective for Mohamed: I would favor narrow inline scope, where a known test and a stable baseline can validate the consequences of enforcement. Recovery checks deserve the same attention as signature validation.",
        "Draft perspective for Mouad: I would prioritize reproducible event correlation and replay summaries before comparing effectiveness across test series. The split between detection and delivery makes both sides of the comparison easier to audit.",
        "These draft perspectives require review and approval from both authors before submission.",
      ] },
      { id: "limitations", title: "Limitations and future work", paragraphs: [
        "The workloads are small, cleartext and selected around known harmless inputs. Rule coverage and false-positive risks extend beyond these inputs. Labeled ground truth suitable for general false-positive or false-negative measurement is unavailable.",
        "The mean latency difference is specific to the recorded comparison. Order effects, VM scheduling and differing inspection methods leave several possible explanations. Repeat matched batches in randomized order and preserve per-request logs.",
        "Queue bypass trades startup availability for a window without inspection. Document failure modes separately. Reconcile cross-author evidence, count malformed rows and validate any future dashboard against bounded offline data before describing its accuracy.",
      ], cites: [1, 14] },
    ],
  },
  conclusion: {
    title: "Conclusion",
    lead: "The recorded comparison illustrates how an inline verdict changes delivery while preserving detection and ordinary HTTP availability in this lab.",
    sections: [
      { id: "findings", title: "Controlled findings", paragraphs: [
        "The project used a two-interface routed sensor, local HTTP signatures, AF_PACKET observation and a scoped NFQUEUE inline policy. In the matched LAB-27 trials both modes detected the marker in every recorded marker request. The passive mode allowed delivery and the inline mode prevented it. Both permitted all recorded legitimate HTTP requests.",
        "LAB-23 recorded forwarding and restored blocking after reboot, with traffic allowed during initialization under bypass. LAB-27 restored IPS after comparison and checked the ordinary and marker paths. Mouad’s work separately verified a reduction in false positives for the labeled tuning cases and selective probe decisions with legitimate controls available.",
      ], accessory: "matched-summary" },
      { id: "next", title: "Further work", paragraphs: [
        "Validate source artifacts, complete cross-author reconciliation and collect larger randomized timing samples. Document multiple failure states and test a reviewed offline event pipeline. Extend the assessment with explicitly labeled controls before drawing broader conclusions about security or performance.",
      ] },
    ],
  },
};

export const implementations: Record<string, { code: string; label: string }> = {
  "endpoint-checks": { code: "ss -lnt\nsystemctl status ssh", label: "Illustrative listener and service checks" },
  "ids-configuration": { code: 'vars:\n  address-groups:\n    HOME_NET: "[192.168.57.0/24]"\n    EXTERNAL_NET: "!$HOME_NET"\n\naf-packet:\n  - interface: ens33\n\nrule-files:\n  - suricata.rules', label: "Selected lines from Mohamed’s reviewed Suricata configuration" },
  "service-configuration": { code: "[Unit]\nWants=nftables.service\nAfter=nftables.service\n\n[Service]\nExecStart=\nExecStart=/usr/bin/suricata -D -q 0 -c /etc/suricata/suricata.yaml --pidfile /run/suricata.pid", label: "Selected settings from two reviewed systemd drop-ins" },
  "network-checks": { code: "ip -br address\nip route show\nsysctl net.ipv4.ip_forward", label: "Illustrative read-only checks" },
  "offline-command": { code: "suricata-update --offline --no-reload\nsuricata -T -c /etc/suricata/suricata.yaml", label: "Recorded update options and illustrative validation command" },
  "service-check": { code: "systemctl is-enabled suricata nftables\nsystemctl is-active suricata nftables", label: "Illustrative service checks" },
};
