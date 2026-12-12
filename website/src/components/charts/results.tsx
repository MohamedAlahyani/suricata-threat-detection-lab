"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Status, Table } from "@/components/documentation/elements";
import { datasets, fraction, latencies, latencyDifference, matched, mean, percent, rateMetrics } from "@/lib/metrics";
import type { Dataset } from "@/types";

function Charts({ dataset }: { dataset: Dataset }) {
  const shortLabels = ["Legitimate success", "Marker detected", "Marker delivered", "Marker prevented"];
  const chartData = rateMetrics.map(({ key }, i) => ({
    name: shortLabels[i],
    IDS: dataset.modes.IDS[key] ? percent(dataset.modes.IDS[key]) : null,
    IPS: dataset.modes.IPS[key] ? percent(dataset.modes.IPS[key]) : null,
  })).filter((row) => row.IDS !== null || row.IPS !== null);
  const latencyData = [{ name: "Mean legitimate latency", IDS: dataset.modes.IDS.meanMs, IPS: dataset.modes.IPS.meanMs }];
  const config = [
    { data: chartData, label: "HTTP outcomes by inspection mode", unit: "%", max: 100 },
    ...(dataset.modes.IDS.meanMs !== null && dataset.modes.IPS.meanMs !== null
      ? [{ data: latencyData, label: "Previously reported mean legitimate latency", unit: " ms", max: 10 }] : []),
  ];
  return <div className="chart-stack" aria-hidden="true">{config.map(({ data, label, unit, max }) => <div key={label} className="chart">
    <strong>{label}</strong>
    <ResponsiveContainer width="100%" height={max === 100 ? 275 : 170}>
      <BarChart data={data} layout="vertical" accessibilityLayer={false} margin={{ left: 2, right: 12 }}>
        <CartesianGrid horizontal={false} stroke="var(--line)" strokeDasharray="3 4" />
        <XAxis type="number" domain={[0, max]} tickFormatter={(value) => value + unit} tick={{ fill: "var(--muted)", fontSize: 11 }} />
        <YAxis type="category" dataKey="name" width={111} tick={{ fill: "var(--muted)", fontSize: 10 }} />
        <Tooltip formatter={(value) => typeof value === "number" ? value + unit : "Unavailable"} contentStyle={{ background: "var(--panel)", borderColor: "var(--line)", color: "var(--ink)" }} />
        <Legend />
        <Bar name="IDS" dataKey="IDS" fill="var(--chart-ids)" radius={[0, 3, 3, 0]} maxBarSize={15} isAnimationActive={false} />
        <Bar name="IPS" dataKey="IPS" fill="var(--accent)" radius={[0, 3, 3, 0]} maxBarSize={15} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  </div>)}</div>;
}

export function Results() {
  const [traffic, setTraffic] = useState("HTTP");
  const [datasetId, setDatasetId] = useState(matched.id);
  const dataset = datasets.find(({ id }) => id === datasetId) ?? matched;
  const diff = latencyDifference(matched);
  const transcriptionMean = mean(latencies.map(({ ms }) => ms));
  return <>
    <section id="outcomes" className="prose-section">
      <div className="inline-controls">
        <div className="segmented" role="group" aria-label="Traffic group">
          {["HTTP", "Scan"].map((item) => <button type="button" aria-pressed={traffic === item} key={item} onClick={() => setTraffic(item)}>{item}</button>)}
        </div>
        {traffic === "HTTP" && <label className="inline-select">Dataset<select aria-label="Dataset" value={datasetId} onChange={(event) => setDatasetId(event.target.value)}>
          {datasets.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select></label>}
      </div>
      {traffic === "Scan" ? <div className="panel"><Status value="Teammate-reported" /><h2>Selective scan prevention</h2>
        <p>Mouad reported selective prevention. Inputs, trial counts and client outcomes are pending. Scan work is evaluated separately from the HTTP workload.</p>
      </div> : <>
        <div className="section-line"><h2>{dataset.title}</h2><Status value={dataset.status} /></div>
        <p>{dataset.author} · {dataset.id === matched.id ? "11 December 2026" : "Underlying extra trials pending reconciliation"}</p>
        <Charts dataset={dataset} />
        <Table caption={dataset.title + " · counts and reported means"} columns={["Metric", "IDS", "IPS"]} rows={[
          ...rateMetrics.map(({ key, label }) => [label, fraction(dataset.modes.IDS[key]), fraction(dataset.modes.IPS[key])]),
          ["Mean legitimate HTTP latency",
            dataset.modes.IDS.meanMs === null ? "Unavailable" : dataset.modes.IDS.meanMs.toFixed(2) + " ms",
            dataset.modes.IPS.meanMs === null ? "Unavailable" : dataset.modes.IPS.meanMs.toFixed(2) + " ms"],
        ]} />
        <p>{dataset.id === matched.id ? "The chart expresses each count as a percentage of its own trial group." : "The overlap with LAB-27 is unknown. The reported counts are kept separate and latency inputs remain pending."}</p>
      </>}
    </section>
    <section id="formulas" className="prose-section"><h2>Denominators and interpretation</h2>
      <ul><li>Detection = marker trials with a corresponding SID alert ÷ marker trials.</li><li>Prevention = marker trials with a correlated blocking decision and no client response ÷ marker trials.</li><li>Availability = successful legitimate HTTP requests ÷ legitimate HTTP requests.</li><li>Successful marker delivery = marker trials with a successful HTTP outcome ÷ marker trials.</li></ul>
      <p>Curl’s <code>000</code> indicates that no HTTP response was received. Attribute prevention by linking the client outcome to a blocked alert. No general false-positive or false-negative rate is calculated from these aggregates.</p>
    </section>
    <section id="latency" className="prose-section"><h2>Latency transcription</h2>
      <p>The reported IDS and IPS means differ by approximately {diff?.toFixed(2)} ms. The five IPS entries transcribed below average {transcriptionMean?.toFixed(4)} ms, which rounds to the reported 7.55 ms. Individual IDS values are unavailable. Recalculate both means against original files when available.</p>
      <Table caption="LAB-27 · previously transcribed IPS legitimate HTTP times" columns={["Transcription entry", "Mode", "Latency (ms)", "Provenance"]} rows={latencies.map((sample, index) =>
        [index + 1, sample.mode, sample.ms.toFixed(3), sample.provenance]
      )} />
      <p>Five legitimate requests per mode, order effects, VM scheduling and differing inspection methods limit any performance inference.</p>
    </section>
    <section id="operations" className="prose-section"><h2>Operational findings</h2>
      <Table caption="Supporting observations" columns={["Work", "Observation", "Status"]} rows={[
        ["LAB-16 · Rules", "Unchanged hashes, no duplicate output, configuration validation exit 0 and regression alerts.", <Status key="status" value="Previously recorded" />],
        ["LAB-23 · Recovery", "Forwarding and marker blocking restored after reboot. Startup traffic passed with bypass.", <Status key="status" value="Previously recorded" />],
        ["LAB-17 · Replay", "Eight outcomes reported to match their originals. Per-trial records pending.", <Status key="status" value="Teammate-reported" />],
        ["Tuning", "Rule tuning work reported. Rule diffs and measured changes pending.", <Status key="status" value="Teammate-reported" />],
      ]} />
    </section>
  </>;
}
