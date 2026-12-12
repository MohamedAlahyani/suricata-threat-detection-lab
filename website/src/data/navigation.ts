export const groups = [
  { title: "Foundations", items: [
    { slug: "", label: "Overview" },
    { slug: "introduction", label: "Introduction" },
    { slug: "state-of-the-art", label: "State of the art" },
  ] },
  { title: "Development", items: [
    { slug: "implementation", label: "Project development" },
    { slug: "architecture", label: "System architecture" },
    { slug: "technology", label: "Suricata technology" },
    { slug: "detection-prevention", label: "Detection and prevention" },
    { slug: "reliability", label: "Reliability and recovery" },
  ] },
  { title: "Evaluation", items: [
    { slug: "results", label: "Experimental evaluation" },
    { slug: "demonstration", label: "Practical demonstration" },
    { slug: "evaluation", label: "Contributions and evaluation" },
    { slug: "conclusion", label: "Conclusion" },
    { slug: "references", label: "References" },
  ] },
];

export const navigation = groups.flatMap(({ items }) => items);
export const supportingRoutes = [
  { slug: "evidence", label: "Experimental evidence" },
  { slug: "experiments", label: "Implementation traceability" },
  { slug: "presentation", label: "Presentation" },
];
export const routes = [...navigation, ...supportingRoutes];
export const hrefFor = (slug: string) => slug ? "/" + slug + "/" : "/";
