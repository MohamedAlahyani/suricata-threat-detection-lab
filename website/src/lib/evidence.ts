export type EveEvent = {
  timestamp: string;
  type: string;
  source: string | null;
  destination: string | null;
  signature: string | null;
  sid: number | null;
  severity: number | null;
  action: string | null;
  raw: Record<string, unknown>;
};

export type EveFilters = { from?: string; to?: string; type?: string; source?: string; sid?: string; action?: string };

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown) {
  return typeof value === "string" ? value : null;
}

function asInteger(value: unknown) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null;
}

export function parseEve(input: string) {
  const events: EveEvent[] = [];
  const skipped: number[] = [];
  input.split(/\r?\n/).forEach((line, index) => {
    if (!line.trim()) return;
    let value: unknown;
    try {
      value = JSON.parse(line);
    } catch {
      skipped.push(index + 1);
      return;
    }
    if (!object(value) || typeof value.timestamp !== "string" ||
      !Number.isFinite(Date.parse(value.timestamp)) || typeof value.event_type !== "string" || !value.event_type) {
      skipped.push(index + 1);
      return;
    }
    const alert = object(value.alert) ? value.alert : {};
    events.push({
      timestamp: value.timestamp, type: value.event_type,
      source: asString(value.src_ip), destination: asString(value.dest_ip),
      signature: asString(alert.signature), sid: asInteger(alert.signature_id),
      severity: asInteger(alert.severity), action: asString(alert.action), raw: value,
    });
  });
  return { events, skipped };
}

export function filterEve(events: EveEvent[], filters: EveFilters) {
  return events.filter((event) => {
    const time = Date.parse(event.timestamp);
    return (!filters.from || time >= Date.parse(filters.from)) &&
      (!filters.to || time <= Date.parse(filters.to)) &&
      (!filters.type || event.type === filters.type) &&
      (!filters.source || event.source === filters.source.trim()) &&
      (!filters.sid || String(event.sid) === filters.sid.trim()) &&
      (!filters.action || event.action === filters.action);
  });
}
