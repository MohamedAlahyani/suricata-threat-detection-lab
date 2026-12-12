import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { evidence } from "@/data/evidence";
import { experiments } from "@/data/experiments";
import { reviewedEve } from "@/data/reviewed-eve";
import { CodeBlock } from "@/components/documentation/code-block";
import { EveExplorer } from "@/components/evidence/explorer";
import { ExperimentStatus, PageTitle, Table } from "@/components/documentation/elements";
import { dropRule } from "@/data/environments";
import { Contents } from "@/components/layout/chrome";

export const metadata: Metadata = { title: "Experimental evidence" };

export default function EvidencePage() {
  return <div className="article-grid"><article>
    <PageTitle title="Experimental evidence" lead="Supporting observations, original source metadata and an offline event extract for the project evaluation." />

    <section id="manifest" className="prose-section">
      <h2>Supporting findings</h2>
      <div className="experiment-list">
        {experiments.map((item) => <div className="experiment evidence-record" key={item.slug}>
          <div>
            <small>{item.category} · {item.author}</small>
            <h3><Link href={"/experiments/" + item.slug + "/"}>{item.title}<ArrowUpRight size={16} aria-hidden /></Link></h3>
            <p>{item.observed}</p>
            <details>
              <summary>Method and interpretation</summary>
              <p>{item.method}</p>
              <p>{item.interpretation}</p>
            </details>
          </div>
          <ExperimentStatus completion={item.completion} evidenceBasis={item.evidenceBasis} />
        </div>)}
      </div>
    </section>

    <section id="provenance" className="prose-section">
      <h2>Evidence provenance</h2>
      <p>Completion describes the work performed. The source label identifies how each outcome is supported. Documented results come from project observations. Original files are listed where reviewed. Teammate reports are attributed to the experiment owner. The prototype label covers the documented interface and reachability check.</p>
      <details>
        <summary>Reviewed source files</summary>
        <Table caption="Source artifacts reviewed for the report" columns={["Record", "Lab", "Source"]} rows={evidence.map((item) => [
          <div key="record"><Link href={item.section}>{item.type}</Link><span className="table-detail">{item.description}</span></div>,
          item.lab, item.filename,
        ])} />
      </details>
    </section>

    <section id="excerpts" className="prose-section"><h2>Reviewed excerpts</h2>
      <p>The harmless marker rule below matches the supplied rule file. The <Link href="/results/#latency">individual HTTP timings</Link> come from the original client output.</p>
      <CodeBlock code={dropRule} label="Reviewed marker rule · lab15.rules" />
    </section>

    <section id="eve" className="prose-section"><h2>Static EVE explorer</h2>
      <p>Six reviewed LAB-27 marker alerts from Mohamed’s export. The extract retains only timestamps, documented lab endpoints, and alert identifiers and decisions.</p>
      <EveExplorer {...reviewedEve} />
    </section>

    <section id="normalization" className="prose-section"><h2>Mouad’s EVE normalization</h2>
      <Table caption="Reviewed EVE and normalized exports" columns={["Mode", "Raw EVE entries", "Normalized entries", "Alert entries"]} rows={[
        ["IDS", 40, 40, "1 allowed"], ["IPS", 25, 25, "1 blocked"],
      ]} />
      <p>Common event fields match between the original and normalized files. All four files parsed without skipped lines. The counts describe these exports. Trial denominators require a mapping to individual requests.</p>
    </section>
  </article><Contents sections={[
    { id: "manifest", title: "Supporting findings" }, { id: "provenance", title: "Evidence provenance" },
    { id: "excerpts", title: "Reviewed excerpts" }, { id: "eve", title: "Static EVE explorer" },
    { id: "normalization", title: "Mouad’s EVE normalization" },
  ]} /></div>;
}
