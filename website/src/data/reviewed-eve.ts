import events from "@/data/lab27-reviewed-events.json";
import { parseEve } from "@/lib/evidence";

export const reviewedEve = parseEve(events.map((event) => JSON.stringify(event)).join("\n"));
