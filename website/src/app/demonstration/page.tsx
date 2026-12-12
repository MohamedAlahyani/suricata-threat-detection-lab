import Link from "next/link";
import type { Metadata } from "next";
import { Simulator } from "@/components/demonstration/simulator";
import { PageTitle } from "@/components/documentation/elements";
import { markerSid } from "@/data/environments";

export const metadata: Metadata = { title: "Practical demonstration" };

export default function Demonstration() {
  return <article>
    <PageTitle title="Compare IDS and IPS" lead="Run the same harmless request through two modeled inspection modes and observe what changes." />
    <Simulator />
    <section id="method" className="prose-section"><h2>Recorded lab methodology</h2>
      <p>The matched HTTP comparison used the same request groups from the Kali client to the victim under passive AF_PACKET alerting and inline NFQUEUE drop. The client, server and sensor exports record what happened in the lab.</p>
      <details><summary>How to validate the comparison in an authorized lab</summary>
        <p>Use an owned isolated client and endpoint, confirm the forward and return path, and establish ordinary HTTP reachability. Alternate the supplied harmless inputs with the ordinary control under each policy. Relate each marker request to SID {markerSid} and the event action before deciding whether it was prevented. Preserve the client output and EVE originals privately.</p>
      </details>
      <p><Link className="text-link" href="/experiments/ids-vs-ips/">Read the experiment record →</Link></p>
    </section>
  </article>;
}
