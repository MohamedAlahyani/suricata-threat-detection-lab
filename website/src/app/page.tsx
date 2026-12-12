import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { Topology } from "@/components/architecture/topology";
import { MatchedSummary } from "@/components/documentation/matched-summary";
import { Status } from "@/components/documentation/elements";
import { ChapterCarousel, ChapterRibbon, OverviewMotion } from "@/components/layout/overview-motion";
import { matched } from "@/lib/metrics";
import { mohamed, mouad } from "@/data/environments";

export default function Home() {
  return <article className="overview">
    <header className="cover">
      <div className="cover-copy">
        <h1>
          <span>Advanced{" "}</span>
          <span>Configuration of the{" "}</span>
          <span>Suricata IPS <span className="title-inset" aria-hidden /></span>
        </h1>
        <p className="lead">How two isolated virtual machines became a routed Suricata testbed for studying detection, selective inline prevention and recovery.</p>
        <div className="cover-actions">
          <Link className="primary-link" href="/implementation/">Read project development <ArrowUpRight size={17} aria-hidden /></Link>
          <Link className="cover-text-link" href="/presentation/">Open presentation <ArrowRight size={17} aria-hidden /></Link>
        </div>
      </div>
      <figure className="cover-art">
        <div className="cover-image">
          <Image src="/design/cover.webp" alt="" fill sizes="(max-width: 700px) 100vw, 42vw" preload unoptimized />
        </div>
        <figcaption><span>Mohamed Alahyani</span><span>Mouad Hassari</span></figcaption>
      </figure>
    </header>

    <ChapterRibbon />

    <OverviewMotion>
      <section id="approach" className="home-section feature-spread">
        <div className="feature-margin">
          <h2>Project <br />development</h2>
          <p>We began with direct communication between Kali and an Ubuntu victim. After establishing SSH and HTTP baselines, we added a routed sensor, tuned passive detection, moved a narrow HTTP policy inline and evaluated how the system behaved during delivery and recovery.</p>
        </div>
        <ChapterCarousel />
      </section>

      <section id="topology" className="home-section full-figure">
        <div className="section-line"><h2>Final system architecture</h2><Link className="text-link" href="/architecture/">Compare architecture phases <ArrowUpRight size={16} aria-hidden /></Link></div>
        <Topology />
      </section>

      <section id="summary" className="home-section feature-spread" data-pin-section>
        <div className="feature-margin" data-pin-heading>
          <p className="eyebrow">Matched HTTP comparison · 11 December 2026</p>
          <h2>Recorded <br />results</h2>
          <Status value={matched.status} />
          <p>Matched HTTP trials using harmless inputs, verified against client, server and alert exports.</p>
          <Link className="cover-text-link" href="/results/">See results and limits <ArrowDownRight size={16} aria-hidden /></Link>
        </div>
        <MatchedSummary />
      </section>

    </OverviewMotion>

    <section id="contributors" className="home-section colophon">
      <h2>Contributions</h2>
      <div className="split">
        <div><h3>{mohamed}</h3><p>Sensor and network foundation, HTTP signatures and prevention, rule management, migration, recovery, comparison and documentation.</p></div>
        <div><h3>{mouad}</h3><p>Scan detection and prevention, SSH correlation, rule tuning, replay validation, EVE normalization and reproducible metrics.</p></div>
      </div>
      <Link className="cover-text-link" href="/evaluation/">Read contributions and evaluation <ArrowUpRight size={17} aria-hidden /></Link>
    </section>
  </article>;
}
