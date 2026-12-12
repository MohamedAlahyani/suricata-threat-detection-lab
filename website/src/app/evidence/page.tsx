import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { evidence } from "@/data/evidence";
import { experiments } from "@/data/experiments";
import { parserReview } from "@/data/reviewed-findings";
import { reviewedEve } from "@/data/reviewed-eve";
import { CodeBlock } from "@/components/documentation/code-block";
import { EveExplorer } from "@/components/evidence/explorer";
import { ExperimentStatus, PageTitle, Status, Table } from "@/components/documentation/elements";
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
      <p>Completion describes the work performed. Artifact verification comes from reviewed source files or reproduced offline calculations. A screenshot can document the visible state at one moment. The full parser run and exact recovery counters are attributed to the project authors’ account. The prototype label covers the documented interface and reachability check.</p>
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
      <Table caption="Reviewed EVE and normalized VM extracts" columns={["Mode", "Raw EVE entries", "Normalized entries", "Alert entries"]} rows={[
        ["IDS", parserReview.vmExtracts.ids, parserReview.vmExtracts.ids, "1 allowed"],
        ["IPS", parserReview.vmExtracts.ips, parserReview.vmExtracts.ips, "1 blocked"],
      ]} />
      <p>Common event fields match between the original and normalized extracts. All four files parsed without skipped lines. The repository also contains {parserReview.repositorySamples.tcp} normalized records from the TCP capture and {parserReview.repositorySamples.ssh} from the SSH capture, with matching totals in their respective EVE exports.</p>
      <p><Status value="Team-reported" /> In the separate full VM run, the project authors report {parserReview.fullRunReported.ids} IDS and {parserReview.fullRunReported.ips} IPS records parsed successfully with zero malformed records. These event totals do not establish trial denominators.</p>
    </section>
  </article><Contents sections={[
    { id: "manifest", title: "Supporting findings" }, { id: "provenance", title: "Evidence provenance" },
    { id: "excerpts", title: "Reviewed excerpts" }, { id: "eve", title: "Static EVE explorer" },
    { id: "normalization", title: "Mouad’s EVE normalization" },
  ]} /></div>;
}
