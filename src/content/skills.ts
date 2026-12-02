export type SkillCategory = {
  category: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Business & Delivery",
    items: [
      "Requirements Analysis",
      "Workflow & Process Modeling",
      "Stakeholder Communication",
      "Phased Rollout Planning",
      "Executive Reporting",
    ],
  },
  {
    category: "Systems & Architecture",
    items: [
      "System Design",
      "API-First Design",
      "Modular Architecture",
      "Data Modeling",
      "Role-Based Access Control",
    ],
  },
  {
    category: "Web Development",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    category: "Native macOS",
    items: ["Swift", "SwiftUI", "AppKit", "Apple Vision", "AVFoundation"],
  },
  {
    category: "Tools & Operations",
    items: ["Git", "Docker", "CI/CD", "Environment Configuration", "Automated Testing"],
  },
  {
    category: "AI & Decision Support",
    items: ["LLM Integration", "AI-Assisted Decision Support", "Explainable Systems"],
  },
];
