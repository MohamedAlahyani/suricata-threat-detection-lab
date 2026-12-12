import type { Mode } from "@/types";

export type RequestKind = "legitimate" | "marker";

export function simulate(mode: Mode, request: RequestKind) {
  const detected = request === "marker";
  const blocked = detected && mode === "IPS";
  return { detected, blocked, delivered: !blocked };
}
