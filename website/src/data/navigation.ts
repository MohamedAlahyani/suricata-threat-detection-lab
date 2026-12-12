export const groups = [
  { title: "Report", items: [
    { slug: "", label: "Overview" },
    { slug: "introduction", label: "Introduction" },
    { slug: "state-of-the-art", label: "State of the art" },
    { slug: "technology", label: "Suricata technology" },
    { slug: "architecture", label: "Lab architecture" },
    { slug: "implementation", label: "Implementation" },
  ] },
  { title: "Experiments", items: [
    { slug: "experiments", label: "Experiment index" },
    { slug: "results", label: "Results" },
    { slug: "evidence", label: "Evidence" },
    { slug: "demonstration", label: "Demonstration" },
  ] },
  { title: "Submission", items: [
    { slug: "evaluation", label: "Critical evaluation" },
    { slug: "conclusion", label: "Conclusion" },
    { slug: "references", label: "References" },
    { slug: "presentation", label: "Presentation" },
  ] },
];

export const navigation = groups.flatMap(({ items }) => items);
export const hrefFor = (slug: string) => slug ? "/" + slug + "/" : "/";
