export type ActiveProject = {
  name: string;
  description: string;
  focus: string;
  technologies: string[];
  status: string;
};

export const currentlyBuilding: ActiveProject[] = [
  {
    name: "ATLASOPS connector framework",
    description:
      "Hardening the integration layer so operational data can be ingested through REST, CSV, and Excel connectors with validation and mapping — the first step toward deploying against real customer data shapes.",
    focus:
      "Schema mapping, ingestion validation, and making the unified operational model trustworthy when sources disagree.",
    technologies: ["FastAPI", "Python", "PostgreSQL", "REST APIs"],
    status: "In active development",
  },
  {
    name: "EOCC role-based operational views",
    description:
      "Designing Mission Control and briefing exports around how different operators actually work — emergency managers, analysts, and executives each need a different slice of the same picture.",
    focus:
      "Role-scoped dashboards, executive briefing structure, and reducing cognitive load under time pressure.",
    technologies: ["Next.js", "TypeScript", "FastAPI"],
    status: "In active development",
  },
  {
    name: "Demo-to-deployment stand-up",
    description:
      "Making both platforms reproducibly deployable via Docker and environment-based configuration, so a stakeholder session can start from a clean operational picture in under a minute.",
    focus:
      "Containerized provisioning, environment config, and repeatable demo datasets for workflow walkthroughs.",
    technologies: ["Docker", "Docker Compose", "Environment config"],
    status: "Ongoing refinement",
  },
];
