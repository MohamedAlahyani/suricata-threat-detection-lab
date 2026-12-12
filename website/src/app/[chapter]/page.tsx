import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { report } from "@/content/report";
import { PageTitle, Cite } from "@/components/documentation/elements";
import { ReportExtra } from "@/components/documentation/report-extras";
import { Contents } from "@/components/layout/chrome";

type Props = { params: Promise<{ chapter: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(report).map((chapter) => ({ chapter }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = report[(await params).chapter];
  return page ? { title: page.title, description: page.lead } : {};
}

export default async function Chapter({ params }: Props) {
  const page = report[(await params).chapter];
  if (!page) notFound();
  return <div className="article-grid"><article>
    <PageTitle {...page} />
    {page.sections.map((section) => <section key={section.id} id={section.id} className="prose-section">
      <h2>{section.title}</h2>
      {section.paragraphs.map((paragraph, i) => <p key={paragraph}>{paragraph}{i === section.paragraphs.length - 1 && section.cites && <> <Cite ids={section.cites} /></>}</p>)}
      {section.accessory && <ReportExtra name={section.accessory} />}
    </section>)}
  </article><Contents sections={page.sections.map(({ id, title }) => ({ id, title }))} /></div>;
}
