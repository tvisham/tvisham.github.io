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
  /** File name in src/assets/awards/. */
  image?: string;
  imageAlt?: string;
};

export const awards: Award[] = [
  {
    title: "STEM Signing Day Honoree",
    detail: "Boeing, Seattle Seahawks & Partnership for Learning",
    date: "Jun 2026",
    icon: "pen",
    color: "#0b57d0",
  },
  {
    title: "DECA Top 20 International Finalist",
    detail: "ICDC · 2nd at WA State 2025, 5th 2026",
    date: "2026",
    icon: "briefcase",
    color: "#1f8fd6",
    url: "https://www.fox13seattle.com/news/teens-early-financial-literacy-debt",
    image: "deca.jpg",
    imageAlt: "Tvisha at the DECA International Career Development Conference",
  },
  {
    title: "InspirASIAN Scholar",
    detail: "InspirASIAN",
    date: "Apr 2026",
    icon: "graduationCap",
    color: "#e8a317",
  },
  {
    title: "NCWIT Aspirations in Computing",
    detail: "Washington Winner · National Honorable Mention",
    date: "Mar 2026",
    icon: "laptopCode",
    color: "#7a4cc2",
  },
  {
    title: "FIRST Robotics World Champion",
    detail: "FRC Team 2910 · also 2026 World runner-up",
    date: "2025",
    icon: "trophy",
    color: "#e0457b",
  },
  {
    title: "Soroptimist International Scholar",
    detail: "Scholarship",
    icon: "medal",
    color: "#2a9d6f",
  },
  {
    title: "Otto Bear Memorial Scholar",
    detail: "Scholarship",
    icon: "book",
    color: "#d9534f",
  },
];
