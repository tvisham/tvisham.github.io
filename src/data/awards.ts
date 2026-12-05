import { photos, type Photo } from "../lib/assets";

export type AwardIcon =
  "pen" | "briefcase" | "graduationCap" | "laptopCode" | "trophy" | "medal" | "book";

export type Award = {
  title: string;
  detail: string;
  /** Leave undefined until the date is known. */
  date?: string;
  icon: AwardIcon;
  color: string;
  /** Where the banner links. */
  url?: string;
  /** Shown in a preview on hover, focus or tap. */
  images?: Photo[];
};

export const awards: Award[] = [
  {
    title: "STEM Signing Day Honoree",
    detail: "Boeing, Seattle Seahawks & Partnership for Learning",
    date: "Jun 2026",
    icon: "pen",
    color: "#0b57d0",
    url: "https://www.boeing.com/company/about-bca/washington/boeing-seahawks-and-partnership-for-learning-honor-50-students-at-stem-signing-day",
    images: photos({
      path: "awards/stem-signing-day.jpg",
      alt: "Tvisha Mishra introduced on stage at Washington STEM Signing Day",
    }),
  },
  {
    title: "DECA Top 20 International Finalist",
    detail: "ICDC · 2nd at WA State 2025, 5th 2026",
    date: "2026",
    icon: "briefcase",
    color: "#1f8fd6",
    url: "https://www.fox13seattle.com/news/teens-early-financial-literacy-debt",
  },
  {
    title: "NCWIT Aspirations in Computing",
    detail: "Washington Winner · National Honorable Mention",
    date: "Mar 2026",
    icon: "laptopCode",
    color: "#7a4cc2",
    url: "https://aspirations.org",
  },
  {
    title: "FIRST Robotics World Champion",
    detail: "FRC Team 2910 · also 2026 World runner-up",
    date: "2025",
    icon: "trophy",
    color: "#e0457b",
    url: "https://www.onshape.com/en/blog/spectre-2025-first-world-championship-robot-built-in-cloud-native-cad",
  },
];

export type Scholarship = {
  name: string;
  /** Plain text when undefined. */
  url?: string;
};

/** Shown together on one "Scholarships" card, in this order. */
export const scholarships: Scholarship[] = [
  { name: "InspirASIAN Scholarship", url: "https://inspirasian.us/scholarships" },
  { name: "Soroptimist Scholarship" },
  {
    name: "Otto Bear Memorial Scholarship",
    url: "https://bold.org/scholarships/otto-bear-memorial-scholarship/",
  },
];

export const scholarshipsCard = {
  title: "Scholarships",
  icon: "graduationCap",
  color: "#e8a317",
} as const satisfies { title: string; icon: AwardIcon; color: string };
