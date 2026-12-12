"use client";

import { useId, useState } from "react";
import { Waypoints } from "lucide-react";
import { Topology } from "./topology";

const phases = [
  { id: "initial", label: "Two guests", title: "Direct communication on one segment",
    note: "The two guests communicate on a shared isolated VMware LAN Segment. The conceptual view leaves the initial addresses unspecified." },
  { id: "routing", label: "Routed sensor", title: "A sensor separates the client from the victim",
    note: "Moving the victim behind a second interface made the sensor the forwarding path. Return routes keep replies on that path." },
  { id: "IDS", label: "Passive IDS", title: "AF_PACKET observes traffic as Linux routes it",
    note: "Suricata receives traffic on ens33 and evaluates signatures. A match can generate an alert while delivery continues." },
  { id: "IPS", label: "Inline IPS", title: "NFQUEUE applies verdicts to selected HTTP packets",
    note: "nftables sends the two directions of forwarded HTTP to queue 0. A matched marker stops at the inline sensor when the drop rule fires. Ordinary HTTP can proceed." },
] as const;

export function InitialTopology() {
  const title = useId();
  return <figure className="topology initial-topology">
    <figcaption className="topology-head">
      <span><Waypoints size={17} aria-hidden /> Initial laboratory network</span>
      <span className="badge">Conceptual reconstruction</span>
    </figcaption>
    <svg viewBox="0 0 640 184" role="img" aria-labelledby={title} className="initial-diagram">
      <title id={title}>Kali client and Ubuntu victim connected directly on one isolated VMware LAN Segment</title>
      <rect x="14" y="12" width="612" height="160" fill="var(--bg)" stroke="var(--line-strong)" strokeDasharray="5 6" />
      <text x="320" y="43" fill="var(--muted)" textAnchor="middle" className="initial-network-label">Isolated VMware LAN Segment</text>
      <rect x="40" y="71" width="192" height="68" fill="var(--panel)" stroke="var(--line-strong)" />
      <rect x="408" y="71" width="192" height="68" fill="var(--panel)" stroke="var(--line-strong)" />
      <path d="M232 104H408 M239 98L232 104L239 110 M401 98L408 104L401 110" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <text x="136" y="112" textAnchor="middle" fill="var(--ink)" className="initial-node-label">Kali client</text>
      <text x="504" y="112" textAnchor="middle" fill="var(--ink)" className="initial-node-label">Ubuntu victim</text>
    </svg>
    <div className="topology-foot"><span><i /> Direct IPv4 communication</span><span>External connectivity disconnected during tests</span></div>
  </figure>;
}

export function ArchitectureEvolution() {
  const [id, setId] = useState<(typeof phases)[number]["id"]>("initial");
  const phase = phases.find((item) => item.id === id) ?? phases[0];

  return <div className="architecture-evolution">
    <div className="segmented evolution-control" role="group" aria-label="Architecture phase">
      {phases.map((item) => <button key={item.id} type="button" aria-pressed={id === item.id} onClick={() => setId(item.id)}>
        {item.label}
      </button>)}
    </div>
    <div className="phase-caption" aria-live="polite">
      <h3>{phase.title}</h3>
      <p>{phase.note}</p>
    </div>
    {id === "initial" ? <InitialTopology /> : <Topology mode={id} blocked={id === "IPS"} />}
  </div>;
}
