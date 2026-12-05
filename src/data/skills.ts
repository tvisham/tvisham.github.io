export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "Java", "TypeScript", "JavaScript", "SQL", "HTML/CSS", "MATLAB"],
  },
  {
    title: "Frameworks & libraries",
    items: [
      "React",
      "Next.js",
      "FastAPI",
      "pandas",
      "NumPy",
      "SciPy",
      "scikit-learn",
      "PyTorch",
      "Streamlit",
    ],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "GitHub Actions",
      "Docker",
      "PostgreSQL",
      "pytest",
      "Azure DevOps",
      "Azure ML",
      "Power BI",
      "Excel",
    ],
  },
];
