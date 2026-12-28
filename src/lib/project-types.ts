export const projectTypes = ["House Construction", "House Renovation", "Small Shed Construction", "Large Shed Construction"] as const;

export type ProjectType = (typeof projectTypes)[number];

export const serviceByProjectType = {
  "House Construction": "House Construction",
  "House Renovation": "House Renovation",
  "Small Shed Construction": "Shed Construction",
  "Large Shed Construction": "Shed Construction",
} as const satisfies Record<ProjectType, string>;
