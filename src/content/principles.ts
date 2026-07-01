export type Principle = {
  index: string;
  title: string;
  description: string;
};

export const principles: Principle[] = [
  {
    index: "01",
    title: "Understand the operator before designing the system",
    description:
      "The person accountable for the outcome comes first. I map their workflow, constraints, and what a good decision looks like before deciding what to build.",
  },
  {
    index: "02",
    title: "Decompose ambiguous problems into deployable steps",
    description:
      "Messy situations become a sequence of answerable questions — each one shippable, testable, and explainable to a skeptical stakeholder.",
  },
  {
    index: "03",
    title: "Ship trust before automation",
    description:
      "A unified operational picture earns the right to recommend actions. I phase rollouts so each layer is trusted before the next one is added.",
  },
  {
    index: "04",
    title: "Build software people can defend",
    description:
      "Outputs must be explainable. In operational contexts, the operator — not the model — owns the decision, and the system should make that accountability clear.",
  },
  {
    index: "05",
    title: "Design for real deployment constraints",
    description:
      "Role-based access, containerized stand-up, environment config, and honest integration boundaries — software has to survive contact with real organizations.",
  },
  {
    index: "06",
    title: "Think in workflows, not feature lists",
    description:
      "People move through loops — intake, unify, assess, decide, act. Designing around the loop is what makes software match how work actually happens.",
  },
  {
    index: "07",
    title: "Use AI where it improves the workflow",
    description:
      "Summarization, explanation, and acceleration — layered on deterministic logic, never replacing the reasoning an operator needs to follow.",
  },
  {
    index: "08",
    title: "Close the loop on outcomes",
    description:
      "A deployment succeeds when someone makes a better decision because the system exists — not when the demo looks impressive.",
  },
];
