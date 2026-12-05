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
  map?: string;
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
  map: asset("map.png"),
  location: "Urbana-Champaign, IL",
  hometown: "from Seattle, WA",
};
