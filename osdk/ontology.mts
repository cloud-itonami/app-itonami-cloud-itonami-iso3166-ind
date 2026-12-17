import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objStatutoryRegistration = defineObject({
  apiName: "StatutoryRegistration",
  displayName: "Statutory Registration",
  pluralDisplayName: "Statutory Registrations",
  description: "A legal registration record for an entity entering the Indian public-sector market, keyed by ISO3166 country code IND.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGstinVerification = defineObject({
  apiName: "GstinVerification",
  displayName: "GSTIN Verification",
  pluralDisplayName: "GSTIN Verifications",
  description: "A Goods and Services Tax Identification Number verification record, tracking verification status and provenance.",
  primaryKeyPropertyApiName: "gstinId",
  titlePropertyApiName: "gstinId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gstinId: str(),
    verificationStatus: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isUnverified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureEntry = defineObject({
  apiName: "RegionalCultureEntry",
  displayName: "Regional Culture Catalog Entry",
  pluralDisplayName: "Regional Culture Catalog Entrys",
  description: "A single catalog entry for a national dish, protected product, beverage, craft, festival, or heritage site within India.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    category: str(),
    name: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summary: str(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the market-entry compliance pipeline, tracking progression through governance stages.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isCompleted: bool(),
    startedAt: ts(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistry = defineObject({
  apiName: "ComplianceRegistry",
  displayName: "Compliance Registry",
  pluralDisplayName: "Compliance Registrys",
  description: "The authoritative registry of market-entry compliance records for India, serving as the system of record.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    iso3166Code: str(),
    totalEntries: int(),
    lastSyncedAt: ts(),
    isOperational: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A directive issued by the market-entry compliance governor to enforce policy or trigger remediation.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    issuedAt: ts(),
    rationale: str(),
    isAcknowledged: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasGstinVerification = defineLink({
  apiName: "hasGstinVerification",
  one: {
    object: objStatutoryRegistration,
    metadata: {
      apiName: "gstinVerifications",
      displayName: "gstinVerifications",
      pluralDisplayName: "gstinVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGstinVerification,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBelongsToRegistry = defineLink({
  apiName: "belongsToRegistry",
  one: {
    object: objStatutoryRegistration,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegistry,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksPhase = defineLink({
  apiName: "tracksPhase",
  one: {
    object: objComplianceRegistry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const linkGovernedByDirective = defineLink({
  apiName: "governedByDirective",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "directives",
      displayName: "directives",
      pluralDisplayName: "directives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkCatalogsCultureEntry = defineLink({
  apiName: "catalogsCultureEntry",
  one: {
    object: objComplianceRegistry,
    metadata: {
      apiName: "cultureEntries",
      displayName: "cultureEntries",
      pluralDisplayName: "cultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalCultureEntry,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const actionVerifyGstinProvenance = defineCreateObjectAction({
  objectType: objGstinVerification,
  apiName: "verify-gstin-provenance",
  displayName: "Verify GSTIN Provenance",
  description: "Fetches and validates the source URL for a GSTIN verification record, updating verification status and retrievedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    gstinId: reqStr(),
    verificationStatus: reqStr(),
    sourceUrl: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateStatutoryRegistration = defineCreateObjectAction({
  objectType: objStatutoryRegistration,
  apiName: "activate-statutory-registration",
  displayName: "Activate Statutory Registration",
  description: "Marks a statutory registration as active after all required compliance checks have passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    iso3166Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "complete-market-entry-phase",
  displayName: "Complete Market-Entry Phase",
  description: "Marks a market-entry phase as completed and advances the sequence to the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "acknowledge-governance-directive",
  displayName: "Acknowledge Governance Directive",
  description: "Records acknowledgment of a governance directive issued by the compliance governor.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedAt: reqTs(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncComplianceRegistry = defineCreateObjectAction({
  objectType: objComplianceRegistry,
  apiName: "sync-compliance-registry",
  displayName: "Sync Compliance Registry",
  description: "Triggers a synchronization of the compliance registry against the authoritative data source, updating lastSyncedAt and totalEntries.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    iso3166Code: reqStr(),
    totalEntries: reqInt(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
