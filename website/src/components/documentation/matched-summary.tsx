import { fraction, latencyDifference, matched } from "@/lib/metrics";

export function MatchedSummary() {
  const stats = [
    { value: fraction(matched.modes.IPS.legitimate), label: "Legitimate HTTP passed", foot: "In each inspection mode" },
    { value: fraction(matched.modes.IPS.prevented), label: "Marker requests blocked", foot: "IPS · IDS allowed " + fraction(matched.modes.IDS.successful) },
    { value: "+" + latencyDifference(matched)?.toFixed(2), unit: "ms", label: "Mean latency difference", foot: "IPS vs. IDS · original client timings" },
  ];

  return <dl className="stat-grid">{stats.map(({ value, unit, label, foot }) =>
    <div className="stat" key={label}>
      <dt>{label}<small>{foot}</small></dt>
      <dd>{value}{unit && <small> {unit}</small>}</dd>
    </div>
  )}</dl>;
}
