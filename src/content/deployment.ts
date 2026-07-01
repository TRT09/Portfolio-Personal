export type DeploymentPhase = {
  phase: string;
  goal: string;
};

export type DeploymentPillar = {
  title: string;
  description: string;
};

export const deploymentIntro =
  "Building software is only half the work. The other half is understanding who will use it, what decision they're trying to make, what constraints they'll face, and what has to be true for them to trust it enough to act.";

export const deploymentPillars: DeploymentPillar[] = [
  {
    title: "Understand the operator first",
    description:
      "Before touching architecture, I map who owns the outcome, what their workflow looks like today, and where information or coordination breaks down.",
  },
  {
    title: "Decompose ambiguous problems",
    description:
      "Messy operational situations get broken into answerable questions: what is happening, why, what should we do next, and what would change our mind.",
  },
  {
    title: "Ship in phases",
    description:
      "Week one might be a trustworthy read-only picture. Week four adds recommendations. Adoption follows trust — I design rollouts so each phase earns the next.",
  },
  {
    title: "Design for real constraints",
    description:
      "Role-based access, explainable outputs, containerized stand-up, and honest integration boundaries — software has to survive security, time pressure, and skeptical stakeholders.",
  },
  {
    title: "Close the loop on outcomes",
    description:
      "A deployment isn't done when the code works. It's done when an operator can make a better decision because the system exists — and can explain why they trusted it.",
  },
];

export const defaultRolloutPhases: DeploymentPhase[] = [
  { phase: "01 · Discover", goal: "Map operators, workflows, data sources, and decision points." },
  { phase: "02 · Unify", goal: "Bring fragmented inputs into one operational model people can inspect." },
  { phase: "03 · Decide", goal: "Layer scoring, recommendations, and explainability on top of trusted data." },
  { phase: "04 · Adopt", goal: "Tailor views by role, automate reporting, and reduce manual hand-offs." },
];
