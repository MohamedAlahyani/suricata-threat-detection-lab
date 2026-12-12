"use client";

import { useState } from "react";
import { Table } from "@/components/documentation/elements";
import { filterEve, type EveEvent, type EveFilters } from "@/lib/evidence";

export function EveExplorer({ events, skipped }: { events: EveEvent[]; skipped: number[] }) {
  const [filters, setFilters] = useState<EveFilters>({});
  const visible = filterEve(events, filters);
  const fields: { key: keyof EveFilters; label: string; inputType?: string; options?: string[] }[] = [
    { key: "from", label: "From (local time)", inputType: "datetime-local" },
    { key: "to", label: "To (local time)", inputType: "datetime-local" },
    { key: "type", label: "Event type", options: [...new Set(events.map((event) => event.type))].sort() },
    { key: "source", label: "Source address" },
    { key: "sid", label: "SID", inputType: "number" },
    { key: "action", label: "Action", options: [...new Set(events.flatMap((event) => event.action ? [event.action] : []))].sort() },
  ];
  return <div>
    <div className="filter-bar">{fields.map(({ key, label, inputType, options }) => <label key={key}>{label}
      {options ? <select value={filters[key] ?? ""} onChange={(event) => setFilters({ ...filters, [key]: event.target.value })}>
        <option value="">All</option>{options.map((option) => <option key={option}>{option}</option>)}
      </select> : <input type={inputType ?? "text"} value={filters[key] ?? ""} onChange={(event) => setFilters({ ...filters, [key]: event.target.value })} />}
    </label>)}</div>
    <p role="status">{visible.length} of {events.length} static events · {skipped.length} skipped records</p>
    {skipped.length > 0 && <details><summary>Skipped line numbers</summary><p>{skipped.join(", ")}</p></details>}
    <Table caption="Reviewed static EVE export" columns={["Timestamp", "Type", "Source", "Destination", "Signature", "SID", "Severity", "Action", "Detail"]} rows={visible.map((event) => [
      event.timestamp, event.type, event.source ?? "—", event.destination ?? "—", event.signature ?? "—", event.sid ?? "—",
      event.severity ?? "—", event.action ?? "—", <details key="json"><summary>JSON</summary><pre>{JSON.stringify(event.raw, null, 2)}</pre></details>,
    ])} />
  </div>;
}
