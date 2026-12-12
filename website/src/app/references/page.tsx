import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { references } from "@/data/references";
import { PageTitle } from "@/components/documentation/elements";

export const metadata: Metadata = { title: "References" };

export default function ReferencesPage() {
  return <article>
    <PageTitle title="References" lead="Documentation and research used to explain network inspection, logging, policy scope and evaluation. Experimental records have separate provenance." />
    <ol className="reference-list">{references.map(({ id, author, title, url, publication }) => <li key={id} id={"ref-" + id}>
      <span>[{id}]</span><div>{author}, <a href={url}>{title} <ExternalLink size={14} /></a>{publication ? ", " + publication : ""}.</div>
    </li>)}</ol>
    <p className="micro-note">Course documents are pending. Suricata sources match Mohamed’s recorded lab version where specified.</p>
  </article>;
}
