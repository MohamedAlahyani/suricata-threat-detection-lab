import Link from "next/link";
import type { Experiment, VerificationStatus } from "@/types";

export function Status({ value }: { value: VerificationStatus }) {
  return <span className="badge status" data-status={value}>{value}</span>;
}

export function ExperimentStatus({ completion, evidenceBasis }: Pick<Experiment, "completion" | "evidenceBasis">) {
  return <div className="experiment-state">
    <span className="badge" data-completion={completion}>{completion}</span>
    <span className="experiment-evidence">{evidenceBasis}</span>
  </div>;
}

export function PageTitle({ tag, title, lead }: { tag?: string; title: string; lead: string }) {
  return <header className="page-title">
    {tag && <p className="eyebrow">{tag}</p>}
    <h1>{title}</h1>
    <p className="lead">{lead}</p>
  </header>;
}

export function Cite({ ids }: { ids: number[] }) {
  return <span className="cites">{ids.map((id) => <Link key={id} href={"/references/#ref-" + id} aria-label={"Reference " + id}>[{id}]</Link>)}</span>;
}

export function Table({ caption, columns, rows }: { caption: string; columns: string[]; rows: React.ReactNode[][] }) {
  return <div className="table-wrap" role="region" aria-label={caption} tabIndex={0}><table>
    <caption>{caption}</caption>
    <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
    <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0
      ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
  </table></div>;
}
