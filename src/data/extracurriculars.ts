export type ExtracurricularLink = {
  label: string;
  url: string;
};

export type Extracurricular = {
  id: string;
  org: string;
  role: string;
  dates: string;
  /** Short text shown in the round logo badge. */
  badge: string;
  badgeColor: string;
  messages: string[];
  links?: ExtracurricularLink[];
  /** File name in src/assets/awards/. */
  image?: string;
  imageAlt?: string;
};

export const extracurriculars: Extracurricular[] = [
  {
    id: "cube",
    org: "CUBE Consulting",
    role: "Consultant",
    dates: "Sep 2026–now",
    badge: "CUBE",
    badgeColor: "#1f5fbf",
    messages: [
      "Building a Python/scikit-learn recommendation model for a VR rehabilitation healthtech client.",
      "It personalizes each patient's session plan from de-identified demographic and outcome data.",
    ],
  },
  {
    id: "hackillinois",
    org: "HackIllinois",
    role: "Experience Team",
    dates: "Sep 2026–now",
    badge: "HI",
    badgeColor: "#c2410c",
    messages: [
      "Planning attendee-facing programming for the Midwest's largest student-run hackathon.",
      "1,000+ hackers, 36 hours, and coordinating activities with corporate sponsors.",
    ],
  },
  {
    id: "frc-2910",
    org: "FRC Team 2910",
    role: "Manufacturing Lead",
    dates: "Sep 2022–May 2026",
    badge: "2910",
    badgeColor: "#1a7f37",
    messages: [
      "Designed, fabricated, assembled and tested robot hardware with CAD, machining and rapid prototyping.",
      "Led competition pit operations, rapid repairs and troubleshooting under tight time limits, and designed training curriculum for new members.",
      "2025 World Champions · 2026 World runner-up",
    ],
  },
  {
    id: "deca",
    org: "DECA",
    role: "Top 20 International Finalist",
    dates: "Sep 2022–May 2026",
    badge: "DECA",
    badgeColor: "#0b57d0",
    messages: [
      "Managed a multi-platform financial-literacy project for 1,000+ K-12 students (20,000+ social impressions).",
      "Featured on FOX 13 and in the Seattle Times.",
      "2nd at WA State 2025 · 5th at WA State 2026 · Top 20 at ICDC 2026",
    ],
    links: [
      {
        label: "FOX 13: WA teens push for earlier financial literacy education",
        url: "https://www.fox13seattle.com/news/teens-early-financial-literacy-debt",
      },
      { label: "FOX 13 video", url: "https://www.fox13seattle.com/video/1659418" },
      {
        label: "Seattle Times: Invest in Students' Futures by Mandating Financial Literacy",
        url: "#",
      },
    ],
    image: "deca.jpg",
    imageAlt: "Tvisha at the DECA International Career Development Conference",
  },
];
