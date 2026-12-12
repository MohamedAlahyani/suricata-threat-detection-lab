import Link from "next/link";
import { PageTitle } from "@/components/documentation/elements";

export default function NotFound() {
  return <article>
    <PageTitle title="Page unavailable" lead="This address does not match a page in the LAB-28 report." />
    <Link href="/" className="primary-link">Return to the report</Link>
  </article>;
}
