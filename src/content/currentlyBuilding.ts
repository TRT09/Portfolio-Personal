export type ActiveWork = {
  name: string;
  note: string;
};

export const currentlyBuilding: ActiveWork[] = [
  {
    name: "ATLASOPS connector framework",
    note: "REST, CSV and Excel ingestion with validation and schema mapping.",
  },
  {
    name: "EOCC role-based operational views",
    note: "Different slices of one picture for managers, analysts and executives.",
  },
  {
    name: "Deployment & infrastructure",
    note: "Reproducible Docker stand-up and environment-based configuration.",
  },
];
