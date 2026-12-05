export type SectionLink = {
  id: string;
  label: string;
};

export const links = {
  email: "tvishacmishra@gmail.com",
  github: "https://github.com/tvisham",
  linkedin: "https://www.linkedin.com/in/tvishamishra/",
  resume: "/Mishra_Tvisha_Resume.pdf",
} as const;

export const mailto = (subject?: string) =>
  subject
    ? `mailto:${links.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${links.email}`;

/** Sections reachable from the hero folders and the Finder sidebar. */
export const sectionLinks: SectionLink[] = [
  { id: "internships", label: "internships" },
  { id: "extracurriculars", label: "extracurriculars" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "awards", label: "awards" },
];

export const contact = {
  subject: "let's get in touch!",
  availability: "Open to Summer 2027 internships",
};
