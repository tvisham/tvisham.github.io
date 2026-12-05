export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Java", "Python", "SQL", "JavaScript", "HTML/CSS", "MATLAB"],
  },
  {
    title: "Frameworks",
    items: ["React", "pandas", "NumPy", "scikit-learn", "PyTorch", "Streamlit", "pytest"],
  },
  {
    title: "Tools",
    items: ["Git", "Azure DevOps", "Azure ML", "Power BI", "Excel"],
  },
];
