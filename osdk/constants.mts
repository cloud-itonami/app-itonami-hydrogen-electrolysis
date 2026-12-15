export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hydrogen-electrolysis" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hydrogen-electrolysis-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hydrogenelectrolysisdesigncomparison" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHydrogenElectrolysis" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hydrogen Electrolysis Design Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for comparing low-temperature water electrolysis reactor designs, tracking fabrication, closure, control, and efficiency analysis artifacts within the Itonami hydrogen-electrolysis actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hydrogen-electrolysis-design-comparison-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReactorDesignCandidate": "entityId",
  "ReactorFabricationRecord": "entityId",
  "ReactorClosureRecord": "entityId",
  "ElectrolysisRunRecord": "entityId",
  "EfficiencyAnalysisReport": "entityId",
  "KotobaDatomRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "rank-electrolysis-candidates": {
    "objectType": "ReactorDesignCandidate",
    "primaryKey": "entityId"
  },
  "seal-reactor-closure": {
    "objectType": "ReactorClosureRecord",
    "primaryKey": "entityId"
  },
  "initiate-electrolysis-run": {
    "objectType": "ElectrolysisRunRecord",
    "primaryKey": "entityId"
  },
  "generate-efficiency-report": {
    "objectType": "EfficiencyAnalysisReport",
    "primaryKey": "entityId"
  },
  "emit-kotoba-datoms": {
    "objectType": "KotobaDatomRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
