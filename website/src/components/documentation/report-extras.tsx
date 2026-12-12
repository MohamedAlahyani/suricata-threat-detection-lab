import { CodeBlock } from "./code-block";
import { Cite, Table } from "./elements";
import { MatchedSummary } from "./matched-summary";
import { TopologyControls } from "@/components/architecture/topology";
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
  if (name === "topology") return <TopologyControls />;
  if (name === "matched-summary") return <MatchedSummary />;
  if (name === "environments") return <Table caption="Recorded environment comparison" columns={["Author", "Platform", "Suricata", "Network placement"]} rows={environments.map((env) =>
    [env.author, env.platform ?? "Pending", env.version ?? "Pending", env.nodes.length ? "Dual-interface Ubuntu sensor, isolated routing" : "Separate setup, exact values pending"]
  )} />;
  if (name === "rules") return <>
    <CodeBlock code={alertRule} label="Reconstructed rule · LAB-12 alert" />
    <CodeBlock code={dropRule} label="Reconstructed rule · LAB-15 drop" />
    <dl className="anatomy">
      <div><dt>Action and header</dt><dd><code>drop http</code> matches the protocol and declares the inline action. The rest of the header scopes the endpoints and destination port.</dd></div>
      <div><dt>Flow and URI</dt><dd><code>flow:established,to_server</code> constrains direction and state. <code>http.uri</code> selects the normalized URI before matching the literal content.</dd></div>
      <div><dt>Identity and revision</dt><dd><code>sid:1000015; rev:2;</code> gives a stable signature identity and a revision for maintenance and analysis.</dd></div>
    </dl>
  </>;
  const snippet = implementations[name];
  return snippet ? <CodeBlock {...snippet} /> : null;
}
