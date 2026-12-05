import { asset } from "../lib/assets";

export type Internship = {
  org: string;
  role: string;
  dates: string;
  place: string;
  bio: string;
  image?: string;
};

export const internships: Internship[] = [
  {
    org: "Jane Street",
    role: "WiSE",
    dates: "Jul 2026",
    place: "NYC",
    bio: "Flown out for intensive problem-solving sessions in probability, game theory and functional programming with traders and engineers.",
    image: asset("jane-street.jpg"),
  },
  {
    org: "Boeing",
    role: "Engineering Intern",
    dates: "Jun–Aug 2025",
    place: "Everett, WA",
    bio: "Traced a production-line bottleneck with Lean Six Sigma and data analysis and presented the fix to executives; assembled a 787 rib panel.",
    image: asset("boeing.jpg"),
  },
  {
    org: "Saffron",
    role: "Data Science Intern",
    dates: "Jul 2024–May 2025",
    place: "Mill Creek, WA",
    bio: "Research, data collection and cleaning to support and optimize AI models for the telecom industry.",
    image: asset("saffron.jpg"),
  },
  {
    org: "Quadrant Technologies",
    role: "Software Engineer Intern",
    dates: "Jun–Aug 2024",
    place: "Seattle, WA",
    bio: "Full-stack restaurant billing and customer-insights app with SQL analytics, Azure DevOps CI/CD and an LLM chatbot.",
    image: asset("quadrant.jpg"),
  },
];
