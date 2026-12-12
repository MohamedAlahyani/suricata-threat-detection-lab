export type Author = "Mohamed Alahyani" | "Mouad Hassari";
export type VerificationStatus = "Previously recorded" | "Teammate-reported" | "Artifact-verified" | "Pending evidence" | "Unfinished";
export type Mode = "IDS" | "IPS";
export type Interface = { name: string | null; address: string | null };
export type Node = { label: string; interfaces: Interface[] };
export type Environment = { author: Author; platform: string | null; version: string | null; nodes: Node[] };
export type ClientOutcome = "response" | "no-response";
export type ServerOutcome = "received" | "not-observed" | null;
export type BlockingDecision = "allowed" | "blocked" | null;
export type Alert = { sid: number; action: BlockingDecision };
export type Trial = { scenarioId: string; client: ClientOutcome; server: ServerOutcome; alert: Alert | null };
export type LatencyMeasurement = { scenarioId: string; mode: Mode; ms: number; provenance: "Conversation transcription" };
export type Rate = { count: number; total: number };
export type ModeResult = { legitimate: Rate; detected: Rate; successful: Rate | null; prevented: Rate | null; meanMs: number | null };
export type Dataset = { id: string; title: string; author: Author; date: string | null; status: VerificationStatus; modes: Record<Mode, ModeResult> };
export type Experiment = {
  slug: string; title: string; lab: string | null; author: Author; category: string;
  status: VerificationStatus; question: string; method: string; expected: string;
  observed: string; limitation: string; reproduce: string; date?: string;
};
export type EvidenceItem = {
  id: string; author: Author; lab: string | null; experiment: string; filename: string | null;
  type: string; description: string; status: VerificationStatus; date: string | null;
  publicPath: string | null; section: string;
};
export type Citation = { id: number; author: string; title: string; url: string; publication?: string };
