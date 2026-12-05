import { photos, type Photo } from "../lib/assets";

export type ExperienceEntry = {
  org: string;
  role: string;
  dates: string;
  place: string;
  bio: string;
  /** Cards with photos show them in a popup on hover, focus or tap; the first is in front. */
  images?: Photo[];
};

export const experience: ExperienceEntry[] = [
  {
    org: "Jane Street",
    role: "WiSE",
    dates: "Jul 2026",
    place: "NYC",
    bio: "Flown out for intensive problem-solving sessions in probability, game theory and functional programming with traders and engineers.",
    images: photos(
      {
        path: "jane-street.jpg",
        alt: "Tvisha at Jane Street's WiSE program in New York",
        objectPosition: "50% 25%",
      },
      {
        path: "jane-street-group.jpg",
        alt: "Tvisha with fellow WiSE participants at Jane Street",
      },
    ),
  },
  {
    org: "Boeing",
    role: "Engineering Intern",
    dates: "Jun–Aug 2025",
    place: "Everett, WA",
    bio: "Traced a production-line bottleneck with Lean Six Sigma and data analysis and presented the fix to executives; assembled a 787 rib panel.",
    images: photos({
      path: "boeing.jpg",
      alt: "Tvisha at Boeing's Everett factory",
      objectPosition: "55% 35%",
    }),
  },
  {
    org: "Saffron",
    role: "Data Science Intern",
    dates: "Jul 2024–May 2025",
    place: "Mill Creek, WA",
    bio: "Research, data collection and cleaning to support and optimize AI models for the telecom industry.",
    images: photos({ path: "saffron.jpg", alt: "Tvisha at Saffron" }),
  },
  {
    org: "Quadrant Technologies",
    role: "Software Engineer Intern",
    dates: "Jun–Aug 2024",
    place: "Seattle, WA",
    bio: "Full-stack restaurant billing and customer-insights app with SQL analytics, Azure DevOps CI/CD and an LLM chatbot.",
    images: photos({ path: "quadrant.jpg", alt: "Tvisha at Quadrant Technologies" }),
  },
];
