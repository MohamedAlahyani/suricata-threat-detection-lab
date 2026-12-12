"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize, Minimize, Timer } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Topology } from "@/components/architecture/topology";
import { InitialTopology } from "@/components/architecture/evolution";
import { Simulator } from "@/components/demonstration/simulator";
import { MatchedSummary } from "@/components/documentation/matched-summary";
import { Status } from "@/components/documentation/elements";
import { mohamed, mouad } from "@/data/environments";
import { parserReview, scanEvidence, sshReplayLimitation, tuning } from "@/data/reviewed-findings";
import { fraction, matched } from "@/lib/metrics";

type Slide = {
  title: string;
  time: number;
  points: string[];
  link: string;
  visual?: "initial" | "routed" | "simulation" | "results";
};

const slides: Slide[] = [
  { title: "Advanced Configuration of the Suricata IPS", time: 30, points: [
    "Can the same engine detect a known HTTP marker, stop delivery inline and keep ordinary HTTP available?",
    "An isolated laboratory gave us control over the endpoints, path and inputs.",
  ], link: "/introduction/" },
  { title: "State of the art", time: 25, points: [
    "Firewalls control reachability. Protocol-aware inspection adds context from fields such as the HTTP URI.",
    "Suricata supports both passive alerts and inline verdicts, with structured EVE output for correlation.",
  ], link: "/state-of-the-art/" },
  { title: "Building the virtual laboratory", time: 50, points: [
    "A Kali client and Ubuntu victim shared an isolated VMware LAN Segment. External connectivity stayed disconnected during tests.",
    "ICMP and routes checked the path. SSH provided administration and HTTP supplied a repeatable service control.",
  ], link: "/implementation/#virtual-machines", visual: "initial" },
  { title: "Adding the routed sensor", time: 40, points: [
    "The dedicated Ubuntu sensor divided the network into two segments, with one interface on each.",
    "Both routes pass through the sensor. Forwarding and interface snapshots support the final topology.",
  ], link: "/architecture/", visual: "routed" },
  { title: "Engineering passive detection", time: 45, points: [
    "Mohamed used Suricata 7.0.3 in AF_PACKET mode on ens33.",
    "A local signature evaluated a harmless string in the normalized HTTP URI and recorded a distinct SID.",
    "Offline rule management reused local rules and exercised validation and regression checks.",
  ], link: "/detection-prevention/#engineering" },
  { title: "Moving inline and restoring service", time: 45, points: [
    "nftables passed selected forwarded HTTP to NFQUEUE 0. The drop verdict could stop delivery.",
    "Systemd and persistent network settings restored the path after reboot. Queue bypass favored availability during initialization.",
    "The stopped-listener and other failure scenarios remain unverified.",
  ], link: "/reliability/" },
  { title: "Practical demonstration", time: 60, points: [
    "Try an ordinary request and the same harmless marker in passive and inline modes.",
    "The browser model illustrates the verdict and delivery. Actual evidence comes from the lab exports.",
  ], link: "/demonstration/", visual: "simulation" },
  { title: "How the system was evaluated", time: 45, points: [
    "Mohamed ran five legitimate requests and three marker requests per mode. Client responses, server receipt and EVE decisions were correlated.",
    "Mouad’s VM exports show SID " + scanEvidence.sid + " allowed in IDS and blocked in IPS, with separate HTTP and SSH controls.",
    "Pooled HTTP totals are credited to both authors and shown separately from Mohamed’s matched series.",
  ], link: "/results/#method" },
  { title: "What the comparison demonstrated", time: 70, points: [
    "Marker detection · IDS " + fraction(matched.modes.IDS.detected) + " · IPS " + fraction(matched.modes.IPS.detected),
    "Legitimate HTTP success · IDS " + fraction(matched.modes.IDS.legitimate) + " · IPS " + fraction(matched.modes.IPS.legitimate),
    "The inline verdict prevented marked delivery in this controlled series.",
  ], link: "/results/#outcomes", visual: "results" },
  { title: "Tuning and reproducibility", time: 45, points: [
    "Mouad’s tuning raised precision from " + tuning.baseline.precision + "% to " + tuning.tuned.precision +
      "% and lowered the false-positive rate from " + tuning.baseline.falsePositiveRate + "% to " + tuning.tuned.falsePositiveRate + "% across four labeled cases.",
    tuning.replayChecks + " archived replay outputs matched the recorded counts. The parser and metrics suite passed all " + parserReview.tests.total + " tests.",
    sshReplayLimitation,
  ], link: "/results/#validation" },
  { title: "Contributions and limitations", time: 45, points: [
    "Mohamed built the routed sensor and HTTP enforcement and collected recovery and matched HTTP evidence.",
    "Mouad correlated SSH alerts, tuned scan detection, checked selective enforcement and implemented the offline parser and metrics.",
    "Both authors interpreted the comparison. The supplementary full-VM parser and recovery totals remain team-reported.",
    "The dashboard remains a prototype with unvalidated live data integration and filters.",
  ], link: "/evaluation/" },
  { title: "Conclusion", time: 40, points: [
    "The project demonstrated selective prevention and legitimate HTTP availability on a controlled route.",
    "Broader evidence requires larger workloads, repeatable failure tests and complete trial-level reconciliation.",
  ], link: "/conclusion/" },
];

const allottedTime = slides.reduce((total, slide) => total + slide.time, 0);
const talkLimit = 600;

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export function Slideshow() {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const slide = slides[index];
  const go = useCallback((step: number) => setIndex((current) => Math.min(slides.length - 1, Math.max(0, current + step))), []);

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (event.altKey || event.ctrlKey || event.metaKey ||
        target?.closest("input, select, textarea, dialog") ||
        (event.key === " " && target?.closest("button, a"))) return;
      if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); go(1); }
      if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); go(-1); }
      if (event.key === "Home") { event.preventDefault(); setIndex(0); }
      if (event.key === "End") { event.preventDefault(); setIndex(slides.length - 1); }
    }
    function onFullscreen() { setFullscreen(document.fullscreenElement === stage.current); }
    document.addEventListener("keydown", keyboard);
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      document.removeEventListener("keydown", keyboard);
      document.removeEventListener("fullscreenchange", onFullscreen);
    };
  }, [go]);

  useEffect(() => {
    if (started === null) return;
    const interval = window.setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 250);
    return () => window.clearInterval(interval);
  }, [started]);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stage.current?.requestFullscreen();
      setFullscreenError(false);
    } catch {
      setFullscreenError(true);
    }
  }

  return <div ref={stage} className="presentation">
    <div className="slide-head">
      <Link href="/"><ArrowLeft size={17} /> Back to report</Link>
      <span className="eyebrow">Project presentation</span>
      <button type="button" className="secondary-link" onClick={toggleFullscreen}>{fullscreen ? <Minimize size={17} /> : <Maximize size={17} />}{fullscreen ? "Exit full screen" : "Full screen"}</button>
    </div>
    {fullscreenError && <p role="status">Full-screen mode is unavailable in this browser context.</p>}
    <progress aria-label="Slide progress" value={index + 1} max={slides.length} />
    <AnimatePresence mode="wait" initial={false}>
      <motion.section key={index} className="slide" aria-label={"Slide " + (index + 1) + " of " + slides.length}
        initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : .12 }}>
        <p className="eyebrow">{clock(slide.time)} allotted</p>
        <h1>{slide.title}</h1>
        {index === 0 && <p className="slide-authors">{mohamed} · {mouad}</p>}
        <ul>{slide.points.map((point) => <li key={point}>{point}</li>)}</ul>
        {slide.visual === "initial" && <InitialTopology />}
        {slide.visual === "routed" && <Topology mode="routing" />}
        {slide.visual === "simulation" && <Simulator compact />}
        {slide.visual === "results" && <><Status value={matched.status} /><MatchedSummary /></>}
        <Link className="text-link slide-link" href={slide.link}>Open report section <ArrowRight size={16} /></Link>
      </motion.section>
    </AnimatePresence>
    <div className="slide-foot">
      <div className="inline-controls">
        <button type="button" className="secondary-link" onClick={() => setStarted(started === null ? Date.now() - elapsed * 1000 : null)}><Timer size={16} />{started === null ? (elapsed ? "Resume timer" : "Start timer") : "Pause timer"}</button>
        {elapsed > 0 && <button type="button" className="icon-btn reset-timer" onClick={() => { setStarted(null); setElapsed(0); }}>Reset</button>}
        <span>{clock(elapsed)} / {clock(talkLimit)}</span>
      </div>
      <nav className="inline-controls" aria-label="Slide controls">
        <button type="button" className="secondary-link" onClick={() => go(-1)} disabled={index === 0}><ArrowLeft size={17} /> Previous</button>
        <span>{index + 1} / {slides.length}</span>
        <button type="button" className="secondary-link" onClick={() => go(1)} disabled={index === slides.length - 1}>Next <ArrowRight size={17} /></button>
      </nav>
    </div>
    <p className="slide-hint">{clock(allottedTime)} planned · {clock(talkLimit - allottedTime)} buffer · Use ← and → to navigate</p>
  </div>;
}
