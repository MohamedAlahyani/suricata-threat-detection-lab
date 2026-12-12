"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Topology } from "@/components/architecture/topology";
import { markerSid, markerUri, normalUri } from "@/data/environments";
import { simulate, type RequestKind } from "@/lib/simulation";
import type { Mode } from "@/types";

export function Simulator({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<Mode>("IPS");
  const [request, setRequest] = useState<RequestKind>("legitimate");
  const [outcome, setOutcome] = useState<ReturnType<typeof simulate> | null>(null);
  return <div className="simulator">
    <p className="eyebrow">Educational simulation · No packets sent</p>
    <div className="inline-controls">
      <div className="segmented" role="group" aria-label="Simulation inspection mode">
        {(["IDS", "IPS"] as const).map((value) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => { setMode(value); setOutcome(null); }}>{value}</button>)}
      </div>
      <label className="inline-select">Request<select aria-label="Request" value={request} onChange={(event) => { setRequest(event.target.value as RequestKind); setOutcome(null); }}>
        <option value="legitimate">Legitimate request</option><option value="marker">Harmless suspicious marker</option>
      </select></label>
      <Button type="button" className="run-button" onClick={() => setOutcome(simulate(mode, request))}><Play size={16} /> Run simulation</Button>
    </div>
    <p><code>GET {request === "marker" ? markerUri : normalUri}</code></p>
    {!compact && <Topology mode={mode} blocked={outcome?.blocked} />}
    <div role="status" className="simulation-status">
      {outcome ? <><strong>{outcome.blocked ? "Marker blocked" : "Request delivered"}</strong>
        <span>{outcome.detected ? "Simulated alert for SID " + markerSid + "." : "The simulated request does not match the marker."}</span>
        <span>{outcome.delivered ? "The model delivers the request to the victim." : "The model stops delivery at the inline sensor."}</span></>
        : <span>Choose an inspection mode and request, then run the simulation.</span>}
    </div>
  </div>;
}
