"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ExperimentStatus } from "@/components/documentation/elements";
import type { Experiment } from "@/types";

export function ExperimentList({ experiments }: { experiments: Experiment[] }) {
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const filtered = experiments.filter((item) => (!author || item.author === author) && (!category || item.category === category));
  return <>
    <div className="filter-bar">
      <label>Author<select value={author} onChange={(event) => setAuthor(event.target.value)}><option value="">All authors</option>{[...new Set(experiments.map((item) => item.author))].sort().map((value) => <option key={value}>{value}</option>)}</select></label>
      <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{[...new Set(experiments.map((item) => item.category))].sort().map((value) => <option key={value}>{value}</option>)}</select></label>
      <span role="status">{filtered.length} of {experiments.length} experiments</span>
    </div>
    <div className="experiment-list">{filtered.map((item) => <article className="experiment" key={item.slug}>
      <div><small>{item.lab} · {item.category} · {item.author}</small><h2><Link href={"/experiments/" + item.slug + "/"}>{item.title}<ArrowUpRight size={17} /></Link></h2><p>{item.question}</p></div>
      <ExperimentStatus completion={item.completion} evidenceBasis={item.evidenceBasis} />
    </article>)}</div>
    {filtered.length === 0 && <p>No experiments match these filters.</p>}
  </>;
}
