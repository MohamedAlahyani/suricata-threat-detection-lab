"use client";

import { useId, useState } from "react";
import { CircleStop, Laptop, Server, Shield, Waypoints } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { environments, segments } from "@/data/environments";
import type { Mode } from "@/types";

export function Topology({ mode = "IPS", blocked = false }: { mode?: Mode | "routing"; blocked?: boolean }) {
  const name = useId();
  const reduced = useReducedMotion();
  const [client, sensor, victim] = environments[0].nodes;
  const nodes = [
    { ...client, Icon: Laptop, caption: "TRAFFIC SOURCE" },
    { ...sensor, Icon: Shield, caption: mode === "IPS" ? "INLINE SENSOR" : mode === "IDS" ? "PASSIVE SENSOR" : "ROUTED SENSOR" },
    { ...victim, Icon: Server, caption: "PROTECTED SERVICE" },
  ];
  return <figure className="topology">
    <figcaption className="topology-head">
      <span><Waypoints size={17} /> Inspection topology</span>
      <span className="badge"><i /> {mode === "IPS" ? "INLINE IPS" : mode === "IDS" ? "PASSIVE IDS" : "ROUTING"}</span>
    </figcaption>
    <div className="topology-canvas">
      <svg className="topology-lines" viewBox="0 0 720 248" preserveAspectRatio="none" role="img" aria-labelledby={name}>
        <title id={name}>{blocked ? "The marker path stops at the sensor" : "Traffic flows from the Kali client through the sensor to the Ubuntu victim, with replies returning via the sensor"}</title>
        <defs>
          <pattern id={name + "-dots"} width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" opacity=".22" /></pattern>
          <marker id={name + "-arrow"} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" viewBox="0 0 7 6"><path d="M0 0 7 3 0 6Z" fill="currentColor" /></marker>
        </defs>
        <rect width="720" height="248" fill={"url(#" + name + "-dots)"} />
        <path d="M199 125H268" stroke="currentColor" strokeWidth="2" markerEnd={"url(#" + name + "-arrow)"} />
        <path d="M452 125H521" stroke={blocked ? "var(--danger)" : "currentColor"} strokeWidth="2" strokeDasharray={blocked ? "4 6" : undefined} markerEnd={blocked ? undefined : "url(#" + name + "-arrow)"} />
        {!blocked && <path d="M521 151H452M268 151H199" stroke="currentColor" opacity=".5" strokeDasharray="3 5" markerEnd={"url(#" + name + "-arrow)"} />}
        {blocked && <path d="M484 119l12 12m0-12-12 12" stroke="var(--danger)" strokeWidth="2" />}
      </svg>
      <div className="segment-labels"><span>CLIENT SEGMENT <b>{segments[0]}</b></span><span>PROTECTED SEGMENT <b>{segments[1]}</b></span></div>
      <div className="nodes">
        {nodes.map(({ label, interfaces, Icon, caption }, index) => <motion.div
          className={"node " + (index === 1 ? "sensor" : "")} key={label}
          initial={false} animate={{ opacity: index === 2 && blocked ? .52 : 1 }} transition={{ duration: reduced ? 0 : .18 }}
        >
          <Icon size={22} aria-hidden />
          <small>{caption}</small>
          <strong>{label}</strong>
          {interfaces.map(({ name, address }) => <span key={address}>{name && <b>{name} </b>}{address}</span>)}
          {index === 2 && blocked && <span className="blocked-node"><CircleStop size={13} /> Marker blocked upstream</span>}
        </motion.div>)}
      </div>
    </div>
    <div className="topology-foot"><span><i /> {mode === "IPS" ? "NFQUEUE 0 · forwarded HTTP" : mode === "IDS" ? "AF_PACKET · ens33" : "IPv4 forwarding · two routed segments"}</span><span>Educational visualization</span></div>
  </figure>;
}

export function TopologyControls() {
  const [mode, setMode] = useState<Mode>("IPS");
  const [marker, setMarker] = useState(false);
  return <>
    <div className="inline-controls">
      <div className="segmented" role="group" aria-label="Inspection mode">{(["IDS", "IPS"] as const).map((value) =>
        <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)}>{value}</button>
      )}</div>
      <label className="check-label"><input type="checkbox" checked={marker} onChange={(event) => setMarker(event.target.checked)} /> Show marker path</label>
    </div>
    <Topology mode={mode} blocked={marker && mode === "IPS"} />
    <p className="diagram-note" aria-live="polite">{marker ? (mode === "IPS" ? "The selected marker is detected and stops at the sensor." : "The passive sensor detects the selected marker and traffic reaches the victim.") : "The ordinary HTTP request reaches the victim and replies return through the sensor."}</p>
  </>;
}
