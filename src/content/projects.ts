export type TitledItem = {
  title: string;
  description: string;
};

export type ArchitectureLayer = {
  name: string;
  detail: string;
};

export type ProjectScreenshot = {
  src: string;
  label: string;
  alt: string;
};

export type OperatorProfile = {
  role: string;
  decision: string;
  stakes: string;
};

export type DeploymentStory = {
  title: string;
  operator: string;
  situation: string;
  constraint: string;
  whatShipped: string;
  whyItMatters: string;
};

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  liveUrl?: string;
  githubUrl?: string;
  docsUrl?: string;
  accent: "green" | "amber";
  heroScreenshot?: ProjectScreenshot;
  galleryScreenshots?: ProjectScreenshot[];
  problem: TitledItem[];
  solution: string;
  solutionPoints: string[];
  features: TitledItem[];
  technology: string[];
  architecture: ArchitectureLayer[];
  architectureNarrative: TitledItem[];
  integrationNote: string;
  technicalChallenges: TitledItem[];
  businessValue: TitledItem[];
  roadmap: TitledItem[];
  lessonsLearned: TitledItem[];
  deploymentContext: string;
  operators: OperatorProfile[];
  deploymentStories: DeploymentStory[];
  deploymentConstraints: TitledItem[];
  adoptionOutcomes: TitledItem[];
  rolloutPhases: { phase: string; goal: string }[];
  metrics: { label: string; value: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "atlasops",
    name: "ATLASOPS",
    tagline: "Enterprise Supply Chain Operations Platform",
    category: "Supply Chain Operations",
    summary:
      "A deployment built around how supply chain teams actually work — centralizing inventory, procurement, logistics, and manufacturing into one operational picture so analysts and leaders can monitor the business and act before disruptions land.",
    liveUrl: "https://www.atlasops.online",
    docsUrl: "https://www.atlasops.online/docs",
    accent: "green",
    heroScreenshot: {
      src: "/projects/atlasops/mission-control.png",
      label: "Mission Control",
      alt: "ATLASOPS Mission Control dashboard showing supply chain health, active shipments, and recommended actions",
    },
    galleryScreenshots: [
      {
        src: "/projects/atlasops/mission-control.png",
        label: "Mission Control",
        alt: "ATLASOPS Mission Control dashboard showing supply chain health, active shipments, and recommended actions",
      },
    ],
    problem: [
      {
        title: "Disconnected systems",
        description:
          "Modern supply chains run on separate tools for inventory, procurement, logistics, and manufacturing that were never designed to talk to each other.",
      },
      {
        title: "Limited operational visibility",
        description:
          "Without a single view, no one can see the whole operation at once — problems hide in the gaps between systems until they become expensive.",
      },
      {
        title: "Slow decision making",
        description:
          "By the time data is gathered from each system and reconciled by hand, the moment to act on it has often already passed.",
      },
      {
        title: "Manual reporting",
        description:
          "Teams spend time assembling status reports across tools instead of working from one operational picture everyone already trusts.",
      },
    ],
    solution:
      "ATLASOPS centralizes inventory, procurement, logistics, warehouse operations, manufacturing visibility, and operational intelligence into a unified platform that enables organizations to monitor operations and make informed decisions.",
    solutionPoints: [
      "One operational model spanning inventory, procurement, logistics, warehouse, and manufacturing.",
      "Executive and operational dashboards that surface what matters without manual reporting.",
      "AI-generated operational summaries that explain the current state in plain language.",
      "Scenario simulation and risk intelligence to weigh decisions before committing to them.",
    ],
    features: [
      { title: "Executive Dashboard", description: "A top-level view of operational health and the metrics leadership actually watches." },
      { title: "Inventory Management", description: "Stock visibility, movement, and reorder signals across locations." },
      { title: "Warehouse Operations", description: "Throughput, capacity, and the day-to-day state of warehouse activity." },
      { title: "Procurement Workflows", description: "Structured purchasing flows from request through approval and order." },
      { title: "Supplier Management", description: "Supplier records, performance, and reliability in one place." },
      { title: "Logistics Dashboard", description: "Shipment and transportation status across lanes and carriers." },
      { title: "Manufacturing Overview", description: "Production visibility connected to the rest of the operation." },
      { title: "AI Operational Summaries", description: "Plain-language summaries of current state, grounded in the platform's data." },
      { title: "Scenario Simulation", description: "Model disruptions and demand changes to see likely operational impact." },
      { title: "Risk Intelligence", description: "Explainable risk signals across suppliers, inventory, and logistics." },
      { title: "Executive Reporting", description: "Structured reports synthesized from the live operational picture." },
      { title: "Notification Center", description: "A single place for the alerts and signals that need attention." },
    ],
    technology: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Docker",
      "JWT Authentication",
      "REST APIs",
    ],
    architecture: [
      { name: "Frontend", detail: "Next.js · React · TypeScript" },
      { name: "API Layer", detail: "FastAPI · REST · JWT" },
      { name: "Domain Services", detail: "Inventory, procurement, logistics…" },
      { name: "Intelligence", detail: "AI summaries · risk · simulation" },
      { name: "Database", detail: "PostgreSQL" },
      { name: "Deployment", detail: "Docker" },
    ],
    architectureNarrative: [
      {
        title: "Frontend",
        description:
          "A Next.js and React frontend in TypeScript, styled with TailwindCSS. The interface is organized by operational area so each part of the business has a clear, dedicated workspace rather than one crowded dashboard.",
      },
      {
        title: "Backend",
        description:
          "A Python backend built on FastAPI, structured into domain services — inventory, procurement, logistics, manufacturing — so each area owns its own logic behind a clean boundary.",
      },
      {
        title: "Database",
        description:
          "PostgreSQL holds the unified operational model. Modeling the relationships between these domains carefully is what lets the platform present one coherent picture instead of stitched-together views.",
      },
      {
        title: "Authentication",
        description:
          "JWT-based authentication secures the API, with access scoped so people see the operational areas relevant to their role.",
      },
      {
        title: "API architecture",
        description:
          "A documented REST API sits between the frontend and the services. Keeping it API-first means the same surface that powers the UI is available for integration.",
      },
      {
        title: "Deployment",
        description:
          "The platform is containerized with Docker and driven by environment-based configuration, so the same build runs consistently from a local stand-up to a hosted environment.",
      },
      {
        title: "Modular design",
        description:
          "Each operational area is a discrete module. New capabilities are added alongside the existing ones rather than by reworking them, which keeps the system changeable as it grows.",
      },
    ],
    integrationNote:
      "ATLASOPS was architected to support enterprise integrations through REST APIs and configurable connectors. Rather than claim live, certified links to specific ERP or warehouse products, the platform exposes a documented REST surface and a connector framework — with working ingestion today through REST, CSV, and Excel, and other sources modeled at the integration boundary.",
    technicalChallenges: [
      {
        title: "Unifying separate operational domains",
        description:
          "Inventory, procurement, logistics, and manufacturing each describe the world differently. The hard part wasn't building any one of them — it was designing a shared data model they could all map into, so the platform presents one operational picture instead of several disconnected ones.",
      },
      {
        title: "Keeping AI summaries grounded",
        description:
          "The AI operational summaries are only useful if they're trustworthy. The challenge was keeping them tied to the platform's actual data rather than letting them drift into plausible-sounding but unsupported statements.",
      },
      {
        title: "Designing for modular growth",
        description:
          "Adding a new operational area shouldn't destabilize the others. Drawing clear module boundaries early — at the cost of some up-front design time — was the tradeoff that kept later features additive rather than disruptive.",
      },
    ],
    businessValue: [
      {
        title: "Centralized visibility",
        description:
          "One place to see inventory, procurement, logistics, and manufacturing means teams stop reconciling systems by hand and start working from a shared picture.",
      },
      {
        title: "Workflow automation",
        description:
          "Structured procurement and operational workflows reduce the manual coordination that slows organizations down.",
      },
      {
        title: "AI-assisted insight",
        description:
          "Operational summaries turn raw state into something a person can read and act on quickly, without building a report first.",
      },
      {
        title: "Decision support",
        description:
          "Simulation and risk intelligence let teams weigh a decision before committing — moving the organization from reacting to anticipating.",
      },
    ],
    roadmap: [
      {
        title: "Connector framework hardening",
        description:
          "Maturing the integration layer toward first-class, configurable connectors for common enterprise systems beyond the generic REST, CSV, and Excel paths.",
      },
      {
        title: "Deeper analytics",
        description:
          "Richer trend and forecasting views layered on top of the unified operational model.",
      },
      {
        title: "Role-tailored dashboards",
        description:
          "Configurable views so each role lands on the operational picture that matters most to them.",
      },
    ],
    lessonsLearned: [
      {
        title: "Model the operation first",
        description:
          "The most important decisions were about the data model, not the framework. Getting the relationships between operational domains right up front is what made everything built on top of it coherent.",
      },
      {
        title: "Explainable beats clever",
        description:
          "Keeping risk signals and AI summaries explainable mattered more than maximizing sophistication. Software that supports a decision has to show its reasoning to be trusted.",
      },
      {
        title: "A modular monolith was the right scope",
        description:
          "Clear module boundaries gave most of the benefits of separation without the operational overhead of distributed services — a deliberate tradeoff for the platform's current stage.",
      },
    ],
    deploymentContext:
      "ATLASOPS is designed as a deployable operational platform — not a slide deck. The goal is to walk an operations team from fragmented tools to one Mission Control surface they can trust, with role-appropriate views and explainable recommendations they can defend to leadership.",
    operators: [
      {
        role: "Operations Manager",
        decision: "Which shipment exception to escalate and what mitigation to authorize",
        stakes: "A late call ties up capital in transit or triggers a stockout downstream",
      },
      {
        role: "Supply Chain Analyst",
        decision: "What the weekly operational picture actually says before leadership reads it",
        stakes: "Manual reconciliation means leadership acts on numbers no one fully trusts",
      },
      {
        role: "Executive / Director",
        decision: "Whether the operation is healthy enough to hold course or needs intervention",
        stakes: "Without a synthesized brief, executives get updates pulled from five different systems",
      },
    ],
    deploymentStories: [
      {
        title: "Shipment exception triage",
        operator: "Operations Manager",
        situation:
          "A high-value lane shows rising delay risk across multiple active shipments.",
        constraint:
          "The manager has minutes, not hours — and needs to know which exception actually matters.",
        whatShipped:
          "Mission Control surfaces delay signals, risk scoring, and a prioritized recommended action tied to live shipment data.",
        whyItMatters:
          "The deployment value isn't the dashboard — it's that the operator can act from one explainable recommendation instead of opening four tools.",
      },
      {
        title: "Executive operational brief",
        operator: "Director of Operations",
        situation:
          "Leadership needs a current-state summary before a supplier review meeting.",
        constraint:
          "Analysts shouldn't spend the morning assembling slides from disconnected exports.",
        whatShipped:
          "AI operational summaries and executive reporting synthesized from the unified model, exportable for review.",
        whyItMatters:
          "Deployment succeeds when the person accountable for the decision believes the brief — because every number traces back to the same operational picture.",
      },
      {
        title: "Inventory blind spot",
        operator: "Supply Chain Analyst",
        situation:
          "Stock positions look fine in the WMS but procurement signals suggest a reorder gap.",
        constraint:
          "Inventory, procurement, and logistics each tell a slightly different story.",
        whatShipped:
          "A single operational model connecting inventory, supplier, and lane data with explainable risk signals.",
        whyItMatters:
          "Unifying the model is the deployment — without it, intelligence layers can't be trusted.",
      },
    ],
    deploymentConstraints: [
      {
        title: "Explainability under accountability",
        description:
          "Recommendations and risk scores must be decomposable — operators need to defend decisions to leadership, not cite a black box.",
      },
      {
        title: "Honest integration boundaries",
        description:
          "The platform is architected for enterprise connectors but ships with REST, CSV, and Excel paths — deployment narratives stay truthful about what's live today.",
      },
      {
        title: "Role-scoped access",
        description:
          "JWT authentication and role boundaries so each operator sees the slice of the operation relevant to their decisions.",
      },
      {
        title: "Reproducible stand-up",
        description:
          "Docker and environment-based configuration so a stakeholder walkthrough starts from a clean, repeatable operational picture.",
      },
    ],
    adoptionOutcomes: [
      {
        title: "One picture replaces manual reconciliation",
        description:
          "Operators stop assembling status across tools and start working from a shared operational model.",
      },
      {
        title: "Faster decisions on exceptions",
        description:
          "Prioritized recommendations reduce the time between seeing a signal and authorizing a response.",
      },
      {
        title: "Leadership briefs from live state",
        description:
          "Executive reporting is generated from the same data analysts use — not a separate, stale export.",
      },
    ],
    rolloutPhases: [
      { phase: "01 · Discover", goal: "Map supply chain workflows, data sources, and who owns each decision." },
      { phase: "02 · Unify", goal: "Ingest and normalize operational data into one inspectable model." },
      { phase: "03 · Decide", goal: "Layer risk intelligence, simulation, and explainable recommendations." },
      { phase: "04 · Adopt", goal: "Role-tailored views, automated briefs, and notification-driven workflows." },
    ],
    metrics: [
      { label: "Operational areas", value: "7+" },
      { label: "Feature modules", value: "12" },
      { label: "Architecture", value: "Modular" },
    ],
  },
  {
    slug: "eocc-hq",
    name: "EOCC HQ",
    tagline: "Enterprise Emergency Operations Platform",
    category: "Emergency Operations",
    summary:
      "A deployment built for how emergency teams coordinate under pressure — one command center fusing incidents, resources, and situational context so managers, analysts, and executives share the same operational picture when minutes matter.",
    liveUrl: "https://www.eocchq.online",
    docsUrl: "https://www.eocchq.online/documentation",
    accent: "amber",
    heroScreenshot: {
      src: "/projects/eocc-hq/mission-control.png",
      label: "Mission Control",
      alt: "EOCC HQ Mission Control dashboard showing emergency health, active incidents, hospital capacity, and recommended actions",
    },
    galleryScreenshots: [
      {
        src: "/projects/eocc-hq/mission-control.png",
        label: "Mission Control",
        alt: "EOCC HQ Mission Control dashboard showing emergency health, active incidents, hospital capacity, and recommended actions",
      },
    ],
    problem: [
      {
        title: "Coordination across many teams",
        description:
          "Emergency operations require multiple teams, systems, and data sources to work together — often with no shared place to do it.",
      },
      {
        title: "Time-sensitive conditions",
        description:
          "Decisions are made under pressure, where the minutes lost to manual hand-offs between systems directly affect outcomes.",
      },
      {
        title: "Fragmented information",
        description:
          "Incident data, resource status, and situational context live in separate places, so no one has the whole picture at once.",
      },
      {
        title: "Limited situational awareness",
        description:
          "Without a unified view, leaders make decisions from partial information and reconstruct what happened only after the fact.",
      },
    ],
    solution:
      "EOCC HQ provides a centralized operational command center for incident management, resource coordination, executive reporting, and AI-assisted decision support.",
    solutionPoints: [
      "One command center fusing incidents, resources, and situational context into a shared operational picture.",
      "Incident management with structured tracking from first report through resolution.",
      "Resource coordination so teams can see what's available and direct it where it's needed.",
      "AI-assisted situation reports and executive briefings synthesized from the live picture.",
    ],
    features: [
      { title: "Mission Control", description: "The unified operational picture teams coordinate from." },
      { title: "Incident Management", description: "Structured incident tracking from first report to resolution." },
      { title: "Operational Dashboard", description: "Headline metrics and the current state of the operation at a glance." },
      { title: "Resource Tracking", description: "Availability and status across the resources a response depends on." },
      { title: "Situation Reports", description: "Current-state reports that keep everyone working from the same facts." },
      { title: "Simulation Center", description: "What-if scenarios to anticipate how a situation might develop." },
      { title: "Executive Briefings", description: "Structured summaries synthesized for leadership from live state." },
      { title: "AI Incident Summaries", description: "Plain-language incident summaries grounded in the platform's data." },
      { title: "GIS Visualization", description: "Geospatial context for incidents and resources on a shared map." },
      { title: "Notification Center", description: "A single place for the alerts that need immediate attention." },
    ],
    technology: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Docker",
      "JWT Authentication",
      "REST APIs",
    ],
    architecture: [
      { name: "Frontend", detail: "Next.js · React · TypeScript" },
      { name: "API Layer", detail: "FastAPI · REST · JWT" },
      { name: "Backend Services", detail: "Incidents, resources, reporting" },
      { name: "Intelligence", detail: "AI summaries · situation reports" },
      { name: "Database", detail: "PostgreSQL" },
      { name: "Deployment", detail: "Docker" },
    ],
    architectureNarrative: [
      {
        title: "Frontend",
        description:
          "A Next.js and React frontend in TypeScript with TailwindCSS, designed so that under pressure the operator's attention stays on the decision, not on navigating the tool.",
      },
      {
        title: "Backend",
        description:
          "A FastAPI backend in Python, organized into services for incident management, resource coordination, and reporting, each behind a clear interface.",
      },
      {
        title: "Database",
        description:
          "PostgreSQL stores the operational model that fuses incidents, resources, and situational context into one shared picture.",
      },
      {
        title: "Authentication",
        description:
          "JWT-based authentication secures access, with permissions scoped to the role a person plays in the operation.",
      },
      {
        title: "API architecture",
        description:
          "A documented REST API connects the frontend to the services and provides the surface other systems integrate against.",
      },
      {
        title: "Deployment",
        description:
          "Containerized with Docker and configuration-driven, so the same build can stand up consistently across environments.",
      },
      {
        title: "Scalability & modular design",
        description:
          "Each operational capability is a discrete module with its own boundary, which keeps the system understandable and lets individual areas grow without reworking the rest.",
      },
    ],
    integrationNote:
      "EOCC HQ does not claim live enterprise integrations. It is built around a documented REST API and a connector framework, so external sources can be integrated through configurable connectors. The paths exercised today are the generic REST, CSV, and Excel connectors, with other feeds modeled at the integration boundary.",
    technicalChallenges: [
      {
        title: "Designing for time pressure",
        description:
          "An interface used during an emergency can't make the operator think about the software. The challenge was deciding what to surface and what to hide so the cognitive load stays on the decision — a design discipline as much as an engineering one.",
      },
      {
        title: "Fusing fragmented information",
        description:
          "Incidents, resources, and situational context arrive in different shapes. Designing one operational model that fuses them into a coherent shared picture, without letting any single source distort it, was the core data challenge.",
      },
      {
        title: "Trustworthy AI under stakes",
        description:
          "AI summaries are an aid, not the decision. Keeping them grounded in the platform's data — and clearly positioned as support rather than authority — was essential for a context where trust is the whole point.",
      },
    ],
    businessValue: [
      {
        title: "Operational coordination",
        description:
          "One command center means teams coordinate from a shared picture instead of reconciling separate systems mid-response.",
      },
      {
        title: "Situational awareness",
        description:
          "Mission Control, GIS visualization, and situation reports give everyone the same current understanding of what's happening.",
      },
      {
        title: "Executive visibility",
        description:
          "Executive briefings synthesized from live state keep leadership informed without pulling responders away to assemble updates.",
      },
      {
        title: "Workflow automation",
        description:
          "Structured incident and resource workflows reduce the manual hand-offs that cost time when it matters most.",
      },
    ],
    roadmap: [
      {
        title: "Live feed connectors",
        description:
          "Maturing the connector framework toward hardened, real-time connectors for external operational and geospatial feeds.",
      },
      {
        title: "Richer simulation",
        description:
          "Expanding the Simulation Center with more scenario types and higher-fidelity projected impact.",
      },
      {
        title: "Multi-team coordination",
        description:
          "Workflows for coordinating across multiple organizations sharing a single operational picture during a joint response.",
      },
    ],
    lessonsLearned: [
      {
        title: "Constraints clarify design",
        description:
          "Designing for a high-pressure context forced sharper decisions about what truly belongs on the screen. Those constraints made the whole product simpler and better.",
      },
      {
        title: "Trust is the feature",
        description:
          "In operational software, the goal isn't sophistication — it's that the person accountable for a decision believes what they're looking at. That shaped every choice about how data and AI are presented.",
      },
      {
        title: "Modularity kept it understandable",
        description:
          "Keeping capabilities modular made the system easier to reason about and extend — a reminder that clarity of structure is itself a feature.",
      },
    ],
    deploymentContext:
      "EOCC HQ is designed to be deployed into high-stakes coordination workflows — where the operator's attention must stay on the decision, not the tool. Every surface is built around a shared operational picture that commanders, analysts, and executives can trust under time pressure.",
    operators: [
      {
        role: "Emergency Operations Manager",
        decision: "Which incidents to prioritize and what posture the operation should take",
        stakes: "Wrong triage means the worst incidents wait while resources go elsewhere",
      },
      {
        role: "Hospital / Resource Coordinator",
        decision: "Where to send available assets and which facilities are at risk",
        stakes: "Poor visibility leads to overloaded hospitals or idle resources in the wrong place",
      },
      {
        role: "Executive / Incident Commander",
        decision: "What leadership needs to know right now and what actions to authorize",
        stakes: "Without a synthesized SITREP, coordination happens through phone chains and stale updates",
      },
    ],
    deploymentStories: [
      {
        title: "Critical alert triage",
        operator: "Emergency Operations Manager",
        situation:
          "Hundreds of open alerts with 205 flagged critical — the team needs to know what to address first.",
        constraint:
          "Decisions happen in minutes; the interface cannot add cognitive load on top of the crisis.",
        whatShipped:
          "Mission Control with prioritized, explainable recommendations and confidence signals tied to the live operational snapshot.",
        whyItMatters:
          "Deployment value is measured in triage quality — the system surfaces what matters first and explains why.",
      },
      {
        title: "Hospital load balancing",
        operator: "Resource Coordinator",
        situation:
          "Multiple hospitals are approaching capacity while incidents continue to escalate.",
        constraint:
          "No one has a single view of facility status, incident severity, and resource availability at once.",
        whatShipped:
          "Resource tracking, hospital capacity signals, and recommended load-balancing actions on a shared map.",
        whyItMatters:
          "Coordinators act from one picture instead of reconciling radio updates, spreadsheets, and separate dashboards.",
      },
      {
        title: "Executive situation report",
        operator: "Incident Commander",
        situation:
          "Leadership needs a structured briefing during an active multi-incident response.",
        constraint:
          "Pulling responders off the line to assemble updates costs time the operation doesn't have.",
        whatShipped:
          "Auto-generated situation reports and executive briefings synthesized from Mission Control, exportable for review.",
        whyItMatters:
          "The deployment closes the loop when leadership can trust a brief generated from the same data responders use.",
      },
    ],
    deploymentConstraints: [
      {
        title: "Determinism under life-safety stakes",
        description:
          "Scoring and recommendations are deterministic and explainable by default — AI enriches, never overrides, the core logic.",
      },
      {
        title: "Designed for time pressure",
        description:
          "Severity coding, impact radii, and one-click workflows keep cognitive load on the decision, not the navigation.",
      },
      {
        title: "Containerized, environment-aware deployment",
        description:
          "Docker-based stand-up with configuration-driven environments for repeatable stakeholder demonstrations.",
      },
      {
        title: "Honest data integration",
        description:
          "Built around REST and connector architecture — live enterprise feeds are modeled at the boundary, not claimed as production integrations.",
      },
    ],
    adoptionOutcomes: [
      {
        title: "Shared situational awareness",
        description:
          "Every role works from the same operational picture instead of parallel, conflicting updates.",
      },
      {
        title: "Faster resource coordination",
        description:
          "Asset assignment and hospital visibility happen in the same tool responders already use for incident management.",
      },
      {
        title: "Leadership informed without disruption",
        description:
          "Executive briefings are generated from live state — responders stay on the line.",
      },
    ],
    rolloutPhases: [
      { phase: "01 · Discover", goal: "Map coordination workflows, data sources, and decision owners across teams." },
      { phase: "02 · Unify", goal: "Fuse incidents, resources, and situational feeds into one operational model." },
      { phase: "03 · Decide", goal: "Layer severity scoring, risk intelligence, and explainable recommendations." },
      { phase: "04 · Adopt", goal: "Role-based views, automated SITREPs, and simulation-driven planning." },
    ],
    metrics: [
      { label: "Operational modules", value: "10" },
      { label: "Shared picture", value: "1 model" },
      { label: "Architecture", value: "Modular" },
    ],
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);
