import { asset } from "../lib/assets";

/** Plain strings render as-is; `{ mark }` segments get the yellow highlighter. */
export type RichText = Array<string | { mark: string }>;

export type Profile = {
  firstName: string;
  lastName: string;
  tagline: string;
  domain: string;
  photo?: string;
  intro: RichText;
  /** Decorative pennant on the intro card's corner. */
  pennant?: string;
  campusPhoto?: string;
  location: string;
  hometown: string;
};

export const profile: Profile = {
  firstName: "tvisha",
  lastName: "mishra",
  tagline: "computer science @ uiuc",
  domain: "tvishamishra.com",
  photo: asset("me.jpg"),
  intro: [
    "I'm a ",
    { mark: "computer science" },
    " student with a statistics minor at the University of Illinois Urbana-Champaign (May 2029). I build ",
    { mark: "data pipelines, machine-learning models and AI agents" },
    ".",
  ],
  pennant: asset("uiuc-pennant.png"),
  campusPhoto: asset("illini-union.jpg"),
  location: "Urbana-Champaign, IL",
  hometown: "from Seattle, WA",
};
