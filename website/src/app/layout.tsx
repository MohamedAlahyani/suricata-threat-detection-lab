import type { Metadata } from "next";
import { Chrome } from "@/components/layout/chrome";
import { report } from "@/content/report";
import { experiments } from "@/data/experiments";
import { navigation, hrefFor } from "@/data/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Advanced Configuration of the Suricata IPS", template: "%s | LAB-28" },
  description: "University project report by Mohamed Alahyani and Mouad Hassari on passive detection, selective inline prevention and recovery in an isolated Suricata lab.",
  authors: [{ name: "Mohamed Alahyani" }, { name: "Mouad Hassari" }],
};

const searchIndex = [
  ...navigation.map(({ slug, label }) => ({ title: label, href: hrefFor(slug), description: report[slug]?.lead ?? "LAB-28 documentation" })),
  ...Object.entries(report).flatMap(([slug, page]) => page.sections.map((section) => ({
    title: section.title, href: hrefFor(slug) + "#" + section.id, description: section.paragraphs[0],
  }))),
  ...experiments.map((experiment) => ({
    title: [experiment.lab, experiment.title].filter(Boolean).join(" · "),
    href: "/experiments/" + experiment.slug + "/", description: experiment.question,
  })),
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><Chrome searchIndex={searchIndex}>{children}</Chrome></body></html>;
}
