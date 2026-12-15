export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ind" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.indmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ind" as const;
export const ONTOLOGY_DISPLAY_NAME = "India Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for India's public-sector market-entry and procurement compliance pipeline, covering statutory registration, GSTIN verification, regional-culture cataloging, and market-entry phase governance" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ind-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryRegistration": "entityId",
  "GstinVerification": "gstinId",
  "RegionalCultureEntry": "catalogEntryId",
  "MarketEntryPhase": "phaseId",
  "ComplianceRegistry": "registryId",
  "GovernanceDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "verify-gstin-provenance": {
    "objectType": "GstinVerification",
    "primaryKey": "gstinId"
  },
  "activate-statutory-registration": {
    "objectType": "StatutoryRegistration",
    "primaryKey": "entityId"
  },
  "complete-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "acknowledge-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "directiveId"
  },
  "sync-compliance-registry": {
    "objectType": "ComplianceRegistry",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
