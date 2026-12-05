import { asset } from "../lib/assets";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  fileName: string;
  name: string;
  summary: string;
  image?: string;
  links: ProjectLink[];
};

// "#" marks a URL that still needs to be filled in.
export const projects: Project[] = [
  {
    fileName: "filinglens.app",
    name: "FilingLens",
    summary: "AI agent that reads and analyzes SEC filings for Fortune 500 companies.",
    image: asset("filinglens.png"),
    links: [
      { label: "Live demo", href: "#" },
      { label: "GitHub", href: "https://github.com/tvisham/filing-lens" },
    ],
  },
  {
    fileName: "dwts.py",
    name: "DWTS Predictor",
    summary: "Predicts Dancing with the Stars eliminations.",
    image: asset("dwts.png"),
    links: [{ label: "GitHub", href: "#" }],
  },
  {
    fileName: "gatebite.app",
    name: "GateBite",
    summary: "Description coming soon.",
    image: asset("gatebite.png"),
    links: [{ label: "GitHub", href: "#" }],
  },
  {
    fileName: "calendar-ext",
    name: "Calendar Sub-groups",
    summary: "Google Calendar sub-group extension.",
    image: asset("calendar-ext.png"),
    links: [{ label: "GitHub", href: "#" }],
  },
];
