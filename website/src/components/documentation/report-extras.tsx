import Link from "next/link";
import { CodeBlock } from "./code-block";
import { Cite, Table } from "./elements";
import { MatchedSummary } from "./matched-summary";
import { Topology, TopologyControls } from "@/components/architecture/topology";
import { ArchitectureEvolution, InitialTopology } from "@/components/architecture/evolution";
import { alertRule, dropRule, environments } from "@/data/environments";
import { implementations } from "@/content/report";

export function Comparison() {
  return <Table caption="Network security control comparison" columns={["Approach", "Inspection and action", "Evidence and constraints"]} rows={[
    [<>Firewall <Cite ids={[10]} /></>, "Allow or deny based on policy, commonly using addresses, ports and connection state.", "Policy matches and counters. Limited request-level context in basic deployments."],
    [<>Suricata <Cite ids={[2, 4]} /></>, "Protocol-aware signatures in passive IDS or inline IPS.", "EVE JSON supports correlation. Visibility and performance depend on placement, rules and workload."],
    [<>Snort <Cite ids={[8]} /></>, "Rule-based detection with inline actions supported by the deployment mode.", "Alert outputs and configurable inspection. Policy tuning and benchmarking remain deployment-specific."],
    [<>Zeek <Cite ids={[9]} /></>, "Passive network security monitoring via protocol analysis and scripts.", "Rich protocol logs for investigation. Use an inline control for direct packet verdicts."],
    [<>Next-generation firewall <Cite ids={[11]} /></>, "Firewall policy with application-aware controls and integrated inspection features.", "Central policy and logging. Capabilities and encrypted visibility depend on configuration and product."],
    [<>NDR <Cite ids={[15]} /></>, "Detects network threat activity using observed events and traffic context. Response may involve other controls.", "Useful for investigation across traffic and systems. Coverage and baseline quality affect results."],
    [<>SIEM integration <Cite ids={[12]} /></>, "Ingests and correlates sensor logs with other telemetry.", "Central search and correlation. Data quality, normalization and timing determine what can be reconstructed."],
  ]} />;
}

export function ReportExtra({ name }: { name: string }) {
  if (name === "comparison") return <Comparison />;
  if (name === "initial-topology") return <InitialTopology />;
  if (name === "routed-topology") return <><Topology mode="routing" /><CodeBlock {...implementations["network-checks"]} /></>;
  if (name === "architecture-evolution") return <ArchitectureEvolution />;
  if (name === "topology") return <TopologyControls />;
  if (name === "matched-summary") return <MatchedSummary />;
  if (name === "evaluation-link") return <p><Link className="text-link" href="/results/#outcomes">Compare the HTTP and scan evaluations →</Link></p>;
  if (name === "packet-lifecycle") return <>
    <ol className="packet-lifecycle">
      <li><strong>Generate</strong> Kali sends an ordinary or marked HTTP request.</li>
      <li><strong>Route</strong> The destination subnet is reached through the sensor.</li>
      <li><strong>Inspect</strong> nftables selects forwarded HTTP for NFQUEUE 0.</li>
      <li><strong>Match</strong> Suricata evaluates the normalized URI against its configured rules.</li>
      <li><strong>Decide</strong> The engine returns an accept or drop verdict.</li>
      <li><strong>Deliver or block</strong> Accepted traffic can reach the victim. The marked drop stops at the sensor.</li>
      <li><strong>Log</strong> A matching rule generates an EVE event.</li>
      <li><strong>Analyze</strong> Compare the event, client response and server receipt.</li>
    </ol>
    <p><Link className="text-link" href="/demonstration/">Open the educational simulation →</Link></p>
  </>;
  if (name === "environments") return <Table caption="Recorded environment comparison" columns={["Author", "Platform", "Suricata", "Network placement"]} rows={environments.map((env) =>
    [env.author, env.platform ?? "Unspecified", env.version ?? "Unspecified", env.nodes.length ? "Dual-interface Ubuntu sensor, isolated routing" : "Shared VM setup"]
  )} />;
  if (name === "rules") return <>
    <CodeBlock code={alertRule} label="Reviewed local rule · passive alert" />
    <CodeBlock code={dropRule} label="Reviewed local rule · inline drop" />
    <dl className="anatomy">
      <div><dt>Action and header</dt><dd><code>drop http</code> matches the protocol and declares the inline action. The rest of the header scopes the endpoints and destination port.</dd></div>
      <div><dt>Flow and URI</dt><dd><code>flow:established,to_server</code> constrains direction and state. <code>http.uri</code> selects the normalized URI before matching the literal content.</dd></div>
      <div><dt>Identity and revision</dt><dd><code>sid:1000015; rev:2;</code> gives a stable signature identity and a revision for maintenance and analysis.</dd></div>
    </dl>
  </>;
  const snippet = implementations[name];
  return snippet ? <CodeBlock {...snippet} /> : null;
}
