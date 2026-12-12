import Link from "next/link";
import type { Metadata } from "next";
import { FolderOpen } from "lucide-react";
import { evidence } from "@/data/evidence";
import { reviewedEve } from "@/data/reviewed-eve";
import { CodeBlock } from "@/components/documentation/code-block";
import { EveExplorer } from "@/components/evidence/explorer";
import { PageTitle, Status, Table } from "@/components/documentation/elements";
import { dropRule } from "@/data/environments";
import { Contents } from "@/components/layout/chrome";

export const metadata: Metadata = { title: "Evidence and provenance" };

export default function EvidencePage() {
  return <div className="article-grid"><article>
    <PageTitle title="Evidence and provenance" lead="The index links recorded claims to the original material needed for independent review." />
    <section id="provenance" className="prose-section">
      <h2>Provenance labels</h2>
      <dl className="anatomy">
        <div><dt><Status value="Previously recorded" /></dt><dd>Recorded in prior project conversation.</dd></div>
        <div><dt><Status value="Teammate-reported" /></dt><dd>Reported by Mouad and awaiting original supporting artifacts.</dd></div>
        <div><dt><Status value="Artifact-verified" /></dt><dd>Independently inspected original artifact. No entries currently qualify.</dd></div>
        <div><dt><Status value="Pending evidence" /></dt><dd>Source material unavailable for review.</dd></div>
        <div><dt><Status value="Unfinished" /></dt><dd>Work with outstanding implementation or validation.</dd></div>
      </dl>
    </section>
    <section id="manifest" className="prose-section"><h2>Evidence index</h2>
      <Table caption="LAB-28 evidence manifest" columns={["Record", "Author", "Lab", "Status"]} rows={evidence.map((item) => [
        <div key="record"><Link href={item.section}>{item.type}</Link><span className="table-detail">{item.description}</span></div>,
        item.author, item.lab ?? "Pending", <Status key="status" value={item.status} />,
      ])} />
    </section>
    <section id="excerpts" className="prose-section"><h2>Available excerpts</h2>
      <p>The marker rule below was reconstructed from the project conversation. The five individual IPS timing values are documented as a <Link href="/results/#latency">conversation transcription</Link>.</p>
      <CodeBlock code={dropRule} label="Reconstructed rule excerpt · original export pending" />
    </section>
    <section id="eve" className="prose-section"><h2>Static EVE explorer</h2>
      {reviewedEve ? <EveExplorer {...reviewedEve} /> : <div className="panel empty-evidence"><FolderOpen size={23} /><div><strong>Reviewed EVE export pending</strong><p>A static, sanitized dataset is required to show event records. Historical exports skipped some malformed lines. The count is unknown.</p></div></div>}
    </section>
  </article><Contents sections={[
    { id: "provenance", title: "Provenance labels" }, { id: "manifest", title: "Evidence index" },
    { id: "excerpts", title: "Available excerpts" }, { id: "eve", title: "Static EVE explorer" },
  ]} /></div>;
}
