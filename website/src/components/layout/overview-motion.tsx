"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const chapters = [
  { title: "Project objectives", href: "/introduction/", detail: "Scope and research objectives" },
  { title: "Project development", href: "/implementation/", detail: "Virtual laboratory, inspection and recovery" },
  { title: "Practical demonstration", href: "/demonstration/", detail: "Compare passive and inline decisions" },
];

export function OverviewMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: "[data-pin-section]", pin: "[data-pin-heading]",
        start: "top 124px", end: () => "+=" + Math.max(0,
          (scope.current?.querySelector("[data-pin-section]")?.clientHeight ?? 0) -
          (scope.current?.querySelector("[data-pin-heading]")?.clientHeight ?? 0)),
        pinSpacing: false, invalidateOnRefresh: true,
      });
      gsap.to("[data-stack-layer]", {
        y: (index) => (index + 1) * -13,
        rotate: (index) => index ? -2.5 : 2.5,
        ease: "none",
        scrollTrigger: { trigger: ".chapter-deck", start: "top 88%", end: "top 40%", scrub: .6 },
      });
    });
    return () => media.revert();
  }, { scope });

  return <div ref={scope}>{children}</div>;
}

export function ChapterRibbon() {
  const [paused, setPaused] = useState(false);
  const items = ["Detection", "Prevention", "Availability", "Recovery"];
  return <div className="chapter-ribbon" data-paused={paused}>
    <span className="sr-only">{items.join(", ")}</span>
    <div className="ribbon-window" aria-hidden>
      <div className="ribbon-track">
        {Array.from({ length: 8 }, (_, repeat) => <div key={repeat} className="ribbon-sequence">{items.map((item) =>
          <span key={item}>{item}<i /></span>
        )}</div>)}
      </div>
    </div>
    <button className="icon-btn ribbon-control" type="button" onClick={() => setPaused(!paused)}
      aria-label={paused ? "Play topic strip" : "Pause topic strip"}>
      {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
    </button>
  </div>;
}

export function ChapterCarousel() {
  const [index, setIndex] = useState(0);
  const chapter = chapters[index];
  function move(direction: number) {
    setIndex((current) => (current + direction + chapters.length) % chapters.length);
  }

  return <div className="chapter-carousel" aria-label="Explore the report">
    <div className="chapter-deck">
      <span className="deck-layer layer-one" data-stack-layer aria-hidden />
      <span className="deck-layer layer-two" data-stack-layer aria-hidden />
      <Link className="deck-link" href={chapter.href}>
        <span><span className="deck-detail">{chapter.detail}</span><strong>{chapter.title}</strong></span>
        <ArrowUpRight size={28} aria-hidden />
      </Link>
    </div>
    <div className="chapter-controls">
      <span aria-live="polite">{index + 1} / {chapters.length} <span className="sr-only">{chapter.title}</span></span>
      <button type="button" className="icon-btn" onClick={() => move(-1)} aria-label="Previous chapter"><ArrowLeft size={18} aria-hidden /></button>
      <button type="button" className="icon-btn" onClick={() => move(1)} aria-label="Next chapter"><ArrowRight size={18} aria-hidden /></button>
    </div>
  </div>;
}
