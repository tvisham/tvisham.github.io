import { asset } from "../lib/assets";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  fileName: string;
  name: string;
  description: string;
  /** Headline numbers, shown as a short bulleted list. */
  results: string[];
  /** Shown as "built with" tags over the demo on hover or focus. */
  stack: string[];
  /** Screenshot or animated demo (GIF). */
  image?: string;
  imageAlt?: string;
  /** First frame of an animated image, shown instead when motion is reduced. */
  still?: string;
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    fileName: "filinglens.app",
    name: "FilingLens",
    description:
      "AI agent that reads SEC 10-K filings, pulls exact financials and summarizes risk factors, citing the filing text for every claim.",
    results: [
      "25 companies · 1,354 risk factors from 50 annual reports, compared year over year",
      "100/100 revenue and net-income values matched exactly to SEC XBRL data",
      "280 Python tests with CI on every push",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL + pgvector",
      "SQLAlchemy",
      "sentence-transformers",
      "Anthropic API",
      "MCP",
      "Next.js",
      "TypeScript",
      "Docker",
      "GitHub Actions",
    ],
    image: asset("filinglens.gif"),
    imageAlt:
      "FilingLens demo: company filings, revenue and net income charts, cited risk factors and evals",
    still: asset("filinglens-still.png"),
    links: [
      { label: "Live demo", href: "https://filinglens-jet.vercel.app/" },
      { label: "GitHub", href: "https://github.com/tvisham/filing-lens" },
    ],
  },
  {
    fileName: "dwts.py",
    name: "DWTS Predictor",
    description:
      "Predicts who gets eliminated each week on Dancing with the Stars and simulates the rest of the season.",
    results: [
      "Picks the eliminated couple 42% of the time vs. 35% for a judges-only baseline (14% random)",
      "Eliminated couple is in its predicted bottom three 77% of the time",
      "20,000-run Monte Carlo season simulation; vote model built from scratch in NumPy/SciPy",
    ],
    stack: [
      "Python",
      "NumPy",
      "SciPy",
      "Monte Carlo simulation",
      "web scraping",
      "HTML/CSS/JavaScript",
    ],
    image: asset("dwts.gif"),
    imageAlt:
      "DWTS Predictor demo: predicted winner, finale odds, judges and viewers table, season odds and backtest",
    still: asset("dwts-still.png"),
    links: [{ label: "GitHub", href: "https://github.com/tvisham/dwts-elimination-predictor" }],
  },
];
