"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize, Minimize, Timer } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Topology } from "@/components/architecture/topology";
import { Simulator } from "@/components/demonstration/simulator";
import { MatchedSummary } from "@/components/documentation/matched-summary";
import { Status } from "@/components/documentation/elements";
import { mohamed, mouad } from "@/data/environments";
import { fraction, matched } from "@/lib/metrics";

const slides = [
  { title: "Advanced Configuration of the Suricata IPS", time: 45, points: ["Compare observation and enforcement on the same isolated HTTP path.", "Evaluate delivery, detection and operational recovery."], link: "/introduction/" },
  { title: "State of the art", time: 55, points: ["Firewalls control reachability. Protocol-aware IPS can enforce on parsed fields.", "Zeek provides monitoring and protocol logs. NDR and SIEM contextualize activity."], link: "/state-of-the-art/" },
  { title: "Isolated network topology", time: 60, points: ["Two VMware segments with a dual-interface Ubuntu sensor in the routing path."], link: "/architecture/" },
  { title: "From signature to verdict", time: 65, points: ["Passive AF_PACKET observes traffic on ens33.", "Inline NFQUEUE 0 applies verdicts to selected forwarded HTTP.", "The marker rule inspects a normalized URI and records a stable SID."], link: "/technology/" },
  { title: "Implementation and recovery", time: 60, points: ["Validate local rules and verify ordinary traffic before and after the inline change.", "LAB-23 recorded restored blocking after reboot. Startup traffic passed under bypass."], link: "/implementation/" },
  { title: "Practical demonstration", time: 80, points: ["Use the same harmless marker in IDS and IPS modes."], link: "/demonstration/" },
  { title: "Recorded HTTP results", time: 75, points: [
    "Marker detection · IDS " + fraction(matched.modes.IDS.detected) + " · IPS " + fraction(matched.modes.IPS.detected),
    "Legitimate HTTP success · IDS " + fraction(matched.modes.IDS.legitimate) + " · IPS " + fraction(matched.modes.IPS.legitimate),
  ], link: "/results/" },
  { title: "Contributions and limitations", time: 65, points: ["Mohamed covered setup, HTTP enforcement, recovery, comparison and documentation.", "Mouad reported tuning, scan prevention, availability, replay, parsing and metrics.", "Original evidence and cross-author reconciliation are pending."], link: "/evaluation/" },
  { title: "Conclusion", time: 35, points: ["Selective inline prevention worked for the recorded marker trials with ordinary HTTP available.", "Repeat with larger, randomized samples and audit failure states using original records."], link: "/conclusion/" },
];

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
      <span className="eyebrow">LAB-28 · Presentation</span>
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
        {index === 2 && <Topology />}
        {index === 5 && <Simulator compact />}
        {index === 6 && <><Status value={matched.status} /><MatchedSummary /></>}
        <Link className="text-link slide-link" href={slide.link}>Open report section <ArrowRight size={16} /></Link>
      </motion.section>
    </AnimatePresence>
    <div className="slide-foot">
      <div className="inline-controls">
        <button type="button" className="secondary-link" onClick={() => setStarted(started === null ? Date.now() - elapsed * 1000 : null)}><Timer size={16} />{started === null ? (elapsed ? "Resume timer" : "Start timer") : "Pause timer"}</button>
        {elapsed > 0 && <button type="button" className="icon-btn reset-timer" onClick={() => { setStarted(null); setElapsed(0); }}>Reset</button>}
        <span>{clock(elapsed)} / 10:00</span>
      </div>
      <nav className="inline-controls" aria-label="Slide controls">
        <button type="button" className="secondary-link" onClick={() => go(-1)} disabled={index === 0}><ArrowLeft size={17} /> Previous</button>
        <span>{index + 1} / {slides.length}</span>
        <button type="button" className="secondary-link" onClick={() => go(1)} disabled={index === slides.length - 1}>Next <ArrowRight size={17} /></button>
      </nav>
    </div>
    <p className="slide-hint">9-minute talk · 1-minute buffer · Use ← and → to navigate</p>
  </div>;
}
