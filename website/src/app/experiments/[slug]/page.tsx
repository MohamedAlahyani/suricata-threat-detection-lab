import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { experiments } from "@/data/experiments";
import { environments } from "@/data/environments";
import { PageTitle, Status } from "@/components/documentation/elements";
import { MatchedSummary } from "@/components/documentation/matched-summary";
import { Contents } from "@/components/layout/chrome";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return experiments.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const experiment = experiments.find((record) => record.slug === slug);
  return experiment ? { title: experiment.title, description: experiment.question } : {};
}

export default async function ExperimentPage({ params }: Props) {
  const { slug } = await params;
  const item = experiments.find((record) => record.slug === slug);
  if (!item) notFound();
  const env = environments.find(({ author }) => author === item.author);
  const position = experiments.indexOf(item);
  const prior = experiments[position - 1];
  const next = experiments[position + 1];
  const sections = [
    { id: "design", title: "Experimental design" },
    { id: "observations", title: "Observed behavior" },
    { id: "limits", title: "Interpretation and limitations" },
    { id: "review", title: "Authorized validation" },
  ];
  return <div className="article-grid"><article>
    <Link className="text-link back-link" href="/experiments/">← Experiment index</Link>
    <PageTitle tag={(item.lab ?? "LAB ID PENDING") + " / " + item.category.toUpperCase()} title={item.title} lead={item.question} />
    <div className="record-meta"><b>{item.author}</b>{item.date && <span>{item.date}</span>}<Status value={item.status} /></div>
    <section className="prose-section" id="design"><h2>Experimental design</h2>
      <dl className="anatomy">
        <div><dt>Environment</dt><dd>{env?.version ? "Isolated VMware network with Suricata " + env.version + "." : "Mouad’s separate environment. Version, interfaces and firewall details pending."} <Link href="/architecture/">View architecture</Link></dd></div>
        <div><dt>Objective and inputs</dt><dd>{item.method}</dd></div>
        <div><dt>Prerequisites</dt><dd>{env?.version ? "Owned isolated lab or a reviewed copy of its outputs. Confirm topology and configuration before collecting or comparing data." : "Reviewed inputs and environment details from the separate lab. Exact prerequisites are pending."}</dd></div>
        <div><dt>Hypothesis and expected behavior</dt><dd>{item.expected}</dd></div>
      </dl>
    </section>
    <section className="prose-section" id="observations"><h2>Observed behavior</h2><p>{item.observed}</p>
      {slug === "ids-vs-ips" && <><MatchedSummary /><p><Link className="text-link" href="/results/">See the complete results →</Link></p></>}
    </section>
    <section className="prose-section" id="limits"><h2>Interpretation and limitations</h2><p>{item.limitation}</p>
      <p><Link className="text-link" href="/evidence/">Review the evidence index →</Link></p>
    </section>
    <section className="prose-section" id="review"><h2>Authorized validation</h2><p>{item.reproduce}</p></section>
    <nav className="pager" aria-label="Adjacent experiments">
      {prior && <Link href={"/experiments/" + prior.slug + "/"}>← {prior.title}</Link>}
      {next && <Link href={"/experiments/" + next.slug + "/"}>{next.title} →</Link>}
    </nav>
  </article><Contents sections={sections} /></div>;
}
