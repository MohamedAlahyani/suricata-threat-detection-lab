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
        "The main comparison uses two isolated VMware networks, one Ubuntu sensor and a harmless string in an HTTP request. The client and destination are owned lab VMs. The documentation site has no connection to the lab.",
        "Suricata was selected because its rule engine supports both modes and its EVE format supports event correlation. This report uses Mohamed’s recorded Suricata 7.0.3 context and treats Mouad’s separate setup independently.",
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
    title: "Lab architecture",
    lead: "A dual-interface Ubuntu sensor routes between two isolated VMware segments and provides the point of observation or enforcement.",
    sections: [
      { id: "topology", title: "Inspection topology", paragraphs: [
        "Kali routes the victim subnet through the sensor’s ens33 address. The victim routes return traffic through ens37. IPv4 forwarding on the sensor connects the two segments.",
        "NFQUEUE 0 covers the two directions of forwarded HTTP on TCP port 80. SSH on TCP port 22 and sensor-originated requests are outside that queue scope.",
      ], accessory: "topology" },
      { id: "environments", title: "Two separate environments", paragraphs: [
        "Mohamed recorded the VMware layout and configuration shown above. Mouad reported a separate environment with different interfaces, Suricata version and firewall configuration. The exact values are pending.",
      ], accessory: "environments" },
    ],
  },
  implementation: {
    title: "Practical implementation",
    lead: "Six phases trace the work from network isolation through controlled enforcement and evaluation.",
    sections: [
      { id: "foundation", title: "1. Foundation and isolation", paragraphs: [
        "Use two isolated VMware networks and configure the documented forward and return routes. Record interface addresses and confirm the protected subnet is reached through the sensor. Verify IPv4 forwarding from the sensor console. The prior record gives interface assignments and forwarding state. Original configuration exports are pending.",
      ], accessory: "network-checks", cites: [7] },
      { id: "ids", title: "2. Passive IDS and logging", paragraphs: [
        "Observe cleartext HTTP on ens33 with Suricata 7.0.3 and AF_PACKET. Use EVE alert identity and timestamps to relate matches to the recorded client activity. The matched IDS run allowed all recorded HTTP requests. Original service arguments and EVE files remain pending.",
      ], accessory: "validation-command", cites: [4] },
      { id: "rules", title: "3. Rule engineering and validation", paragraphs: [
        "Keep harmless marker signatures local and assign a unique SID per rule. LAB-15 detected the original and URI-encoded markers. In LAB-16 the offline update left hashes unchanged, the duplicate SID check printed nothing, configuration validation exited 0 and regression alerts were recorded.",
        "The run used existing local rule material. New signature download and full rollback are outside the verified outcomes.",
      ], accessory: "offline-command", cites: [3, 5] },
      { id: "inline", title: "4. Inline migration and selective enforcement", paragraphs: [
        "Move the HTTP policy onto the forwarding path using nftables and NFQUEUE 0. Record queue scope before enabling the drop rule and keep nonmatching HTTP as a control. Check a matching request against both client outcome and sensor decision.",
        "The recorded HTTP path includes both forward directions. SSH and sensor-originated requests are outside that scope. Original firewall exports are pending.",
      ], accessory: "firewall-check", cites: [2, 6] },
      { id: "recovery", title: "5. Persistence and recovery", paragraphs: [
        "LAB-23 recorded enabled services, persistence after reboot, continued forwarding and restored marker blocking. Queue bypass permitted traffic during initialization. Reserve separate scenarios for stopped listener, queue pressure and service fault behavior. A fully stopped-service test remains unconfirmed.",
      ], accessory: "service-check" },
      { id: "evaluation", title: "6. Comparison, replay and metrics", paragraphs: [
        "LAB-27 compared the same request workload across the two configurations, then restored IPS and checked normal requests and marker blocking. Some malformed EVE lines were skipped in exports. Their count is unknown.",
        "Mouad reported eight replay tests with outcomes matching the originals and processing real EVE logs. Mohamed’s LAB-26 prototype was reachable via an SSH tunnel. Live data integration and filter accuracy remain unvalidated.",
      ] },
    ],
  },
  evaluation: {
    title: "Critical evaluation",
    lead: "The experiments support a narrow claim about selective HTTP prevention under the recorded lab configuration.",
    sections: [
      { id: "contributions", title: "Author contributions", paragraphs: [
        "Mohamed Alahyani worked on the foundation, dedicated sensor, signatures, HTTP detection and prevention, rule management, migration, persistence and recovery, the partial dashboard, the matched comparison and website development.",
        "Mouad Hassari reported contributions in foundation work, tuning, scan prevention, service availability, replay validation, EVE parsing, metrics and evidence consolidation. Individual lab ownership should be checked when project records become available.",
      ] },
      { id: "opinions", title: "Author perspectives for review", paragraphs: [
        "Draft perspective for Mohamed: I would favor narrow inline scope, where a known test and a stable baseline can validate the consequences of enforcement. Recovery checks deserve the same attention as signature validation.",
        "Draft perspective for Mouad: I would prioritize reproducible event correlation and replay summaries before comparing effectiveness across separate environments. The split between detection and delivery makes both sides of the comparison easier to audit.",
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
        "LAB-23 recorded forwarding and restored blocking after reboot, with traffic allowed during initialization under bypass. LAB-27 restored IPS after comparison and checked the ordinary and marker paths.",
      ], accessory: "matched-summary" },
      { id: "next", title: "Further work", paragraphs: [
        "Validate source artifacts, complete cross-author reconciliation and collect larger randomized timing samples. Document multiple failure states and test a reviewed offline event pipeline. Extend the assessment with explicitly labeled controls before drawing broader conclusions about security or performance.",
      ] },
    ],
  },
};

export const implementations: Record<string, { code: string; label: string }> = {
  "network-checks": { code: "ip -br address\nip route show\nsysctl net.ipv4.ip_forward", label: "Illustrative read-only checks" },
  "validation-command": { code: "suricata --build-info", label: "Illustrative version and capture support check" },
  "offline-command": { code: "suricata-update --offline --no-reload\nsuricata -T -c /etc/suricata/suricata.yaml", label: "Recorded update options and illustrative validation command" },
  "firewall-check": { code: "sudo nft list ruleset", label: "Illustrative read-only firewall check" },
  "service-check": { code: "systemctl is-enabled suricata nftables\nsystemctl is-active suricata nftables", label: "Illustrative service checks" },
};
