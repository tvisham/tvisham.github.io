import { asset } from "../lib/assets";

/** Plain strings render as-is; `{ mark }` segments get the yellow highlighter. */
export type RichText = Array<string | { mark: string }>;

export type Education = {
  school: string;
  degree: string;
  minor?: string;
  graduation: string;
  /** Left out until filled in; nothing renders for it while empty. */
  gpa?: string;
  coursework?: string[];
};

export type Profile = {
  firstName: string;
  lastName: string;
  tagline: string;
  domain: string;
  photo?: string;
  intro: RichText;
  /** Decorative pennant on the intro card's corner. */
  pennant?: string;
  postcard?: string;
  hometown: string;
  education: Education;
};

export const profile: Profile = {
  firstName: "tvisha",
  lastName: "mishra",
  tagline: "computer science @ uiuc",
  domain: "tvisham.github.io",
  photo: asset("me.jpg"),
  intro: [
    "I'm a ",
    { mark: "computer science" },
    " student at UIUC with a minor in statistics. I like turning messy problems into ",
    { mark: "working software" },
    " and understanding the math behind the decisions. Lately that's meant ",
    { mark: "full-stack apps, backend APIs and simulations" },
    ".",
  ],
  pennant: asset("uiuc-pennant.png"),
  postcard: asset("seattle-postcard.jpg"),
  hometown: "from Seattle, WA",
  education: {
    school: "University of Illinois Urbana-Champaign",
    degree: "B.S. Computer Science",
    minor: "Minor in Statistics",
    graduation: "Expected May 2029",
  },
};
