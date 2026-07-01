export type SkillCategory = {
  category: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    items: ["TypeScript", "Python", "SQL", "JavaScript"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "REST API design", "Domain services", "JWT authentication"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "TailwindCSS", "Framer Motion"],
  },
  {
    category: "Architecture",
    items: [
      "Modular system design",
      "Layered services",
      "API-first design",
      "Operational data modeling",
    ],
  },
  {
    category: "Cloud",
    items: ["Docker", "Containerized deployment", "Environment-based config"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Relational data modeling", "Schema design"],
  },
  {
    category: "AI",
    items: [
      "Grounded LLM summaries",
      "AI-assisted decision support",
      "Explainable risk modeling",
    ],
  },
  {
    category: "Developer Tools",
    items: ["Git", "OpenAPI / Swagger", "CI/CD", "Observability tooling"],
  },
  {
    category: "Deployment & Delivery",
    items: [
      "Workflow mapping",
      "Stakeholder communication",
      "Phased rollouts",
      "Requirements decomposition",
      "Executive briefings",
      "Demo-driven validation",
    ],
  },
  {
    category: "Enterprise Concepts",
    items: [
      "Operational intelligence",
      "Decision support systems",
      "Integration architecture",
      "Role-based access control",
    ],
  },
];
