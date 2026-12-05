import { asset } from "../lib/assets";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  fileName: string;
  name: string;
  summary: string;
  /** Screenshot or animated demo (GIF). */
  image?: string;
  imageAlt?: string;
  /** First frame of an animated image, shown instead when motion is reduced. */
  still?: string;
  links: ProjectLink[];
};

// "#" marks a URL that still needs to be filled in.
export const projects: Project[] = [
  {
    fileName: "filinglens.app",
    name: "FilingLens",
    summary: "AI agent that reads and analyzes SEC filings for Fortune 500 companies.",
    image: asset("filinglens.gif"),
    imageAlt:
      "FilingLens demo: company filings, revenue and net income charts, cited risk factors and evals",
    still: asset("filinglens-still.png"),
    links: [
      { label: "Live demo", href: "#" },
      { label: "GitHub", href: "https://github.com/tvisham/filing-lens" },
    ],
  },
  {
    fileName: "dwts.py",
    name: "DWTS Predictor",
    summary: "Predicts Dancing with the Stars eliminations.",
    image: asset("dwts.gif"),
    imageAlt:
      "DWTS Predictor demo: predicted winner, finale odds, judges and viewers table, season odds and backtest",
    still: asset("dwts-still.png"),
    links: [{ label: "GitHub", href: "#" }],
  },
];
