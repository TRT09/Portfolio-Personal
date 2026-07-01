export type EnterpriseTheme = {
  title: string;
  description: string;
};

export const whyEnterpriseIntro =
  "What draws me to enterprise software is the operations underneath it. I like learning how a large organization actually runs — where decisions get made, where information gets stuck, and how the right software can make all of it clearer. These are the domains and problems I find genuinely interesting.";

export const whyEnterpriseThemes: EnterpriseTheme[] = [
  {
    title: "Supply Chains",
    description:
      "Coordinating inventory, procurement, logistics, and manufacturing across systems that rarely share a single view of the operation.",
  },
  {
    title: "Emergency Operations",
    description:
      "Coordinating people, resources, and information under time pressure, where clarity directly affects outcomes.",
  },
  {
    title: "Healthcare",
    description:
      "Operational coordination across teams and resources, where the work is complex and the margin for confusion is small.",
  },
  {
    title: "Manufacturing",
    description:
      "Connecting production to the rest of the operation so decisions are made with the whole picture in view.",
  },
  {
    title: "Transportation",
    description:
      "Moving things through networks of constraints, schedules, and exceptions that have to be reasoned about together.",
  },
  {
    title: "Infrastructure",
    description:
      "The systems organizations depend on to keep running — where reliability and understandability matter more than novelty.",
  },
  {
    title: "Operational Intelligence",
    description:
      "Turning fragmented operational data into one trustworthy picture that a person can read and act on.",
  },
  {
    title: "Decision Support",
    description:
      "Helping people make faster, better-informed decisions — supporting judgment rather than trying to replace it.",
  },
  {
    title: "Distributed Systems",
    description:
      "Reasoning about systems where parts fail independently and coordination is the hard problem worth getting right.",
  },
  {
    title: "Business Workflows",
    description:
      "Modeling how work actually moves through an organization, so the software mirrors the operation instead of fighting it.",
  },
];
