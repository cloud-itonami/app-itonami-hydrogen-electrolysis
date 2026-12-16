import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReactorDesignCandidate = defineObject({
  apiName: "ReactorDesignCandidate",
  displayName: "Reactor Design Candidate",
  pluralDisplayName: "Reactor Design Candidates",
  description: "A ranked low-temperature water electrolysis reactor candidate evaluated by the deterministic comparison actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    candidateName: str(),
    electrolyteType: str(),
    operatingTemperatureCelsius: dbl(),
    stackCount: int(),
    rankScore: dbl(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objElectrolysisRunRecord = defineObject({
  apiName: "ElectrolysisRunRecord",
  displayName: "Electrolysis Run Record",
  pluralDisplayName: "Electrolysis Run Records",
  description: "A record of a simulated electrolysis run initiated against a reactor design candidate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    simulatorShaPin: str(),
    hydrogenOutputLitersPerHour: dbl(),
    energyConsumptionKw: dbl(),
    runStatus: str(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEfficiencyAnalysisReport = defineObject({
  apiName: "EfficiencyAnalysisReport",
  displayName: "Efficiency Analysis Report",
  pluralDisplayName: "Efficiency Analysis Reports",
  description: "A generated report comparing hydrogen production efficiency across reactor candidates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportText: str(),
    overallEfficiencyPercent: dbl(),
    candidatesEvaluated: int(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReactorFabricationRecord = defineObject({
  apiName: "ReactorFabricationRecord",
  displayName: "Reactor Fabrication Record",
  pluralDisplayName: "Reactor Fabrication Records",
  description: "A record tracking the fabrication process of a selected reactor design candidate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fabricationBatchId: str(),
    weldSeamCount: int(),
    fabricationStatus: str(),
    qualityCheckPassed: bool(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReactorClosureRecord = defineObject({
  apiName: "ReactorClosureRecord",
  displayName: "Reactor Closure Record",
  pluralDisplayName: "Reactor Closure Records",
  description: "A sealed closure record for a fabricated reactor, enforcing containment integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    closureSealId: str(),
    sealPressurePa: dbl(),
    isSealed: bool(),
    closureTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatomRecord = defineObject({
  apiName: "KotobaDatomRecord",
  displayName: "Kotoba Datom Record",
  pluralDisplayName: "Kotoba Datom Records",
  description: "A datom-style record emitted by the actor for Kotoba S-form knowledge graph ingestion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomAttribute: str(),
    datomValue: str(),
    datomTxId: int(),
    emittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCandidateHasRun = defineLink({
  apiName: "candidateHasRun",
  one: {
    object: objReactorDesignCandidate,
    metadata: {
      apiName: "runRecords",
      displayName: "runRecords",
      pluralDisplayName: "runRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElectrolysisRunRecord,
    metadata: {
      apiName: "designCandidate",
      displayName: "designCandidate",
      pluralDisplayName: "designCandidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunContributesToReport = defineLink({
  apiName: "runContributesToReport",
  one: {
    object: objElectrolysisRunRecord,
    metadata: {
      apiName: "contributingReports",
      displayName: "contributingReports",
      pluralDisplayName: "contributingReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEfficiencyAnalysisReport,
    metadata: {
      apiName: "runRecord",
      displayName: "runRecord",
      pluralDisplayName: "runRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCandidateFabricatedAs = defineLink({
  apiName: "candidateFabricatedAs",
  one: {
    object: objReactorDesignCandidate,
    metadata: {
      apiName: "fabricationRecords",
      displayName: "fabricationRecords",
      pluralDisplayName: "fabricationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReactorFabricationRecord,
    metadata: {
      apiName: "designCandidate",
      displayName: "designCandidate",
      pluralDisplayName: "designCandidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFabricationSealedBy = defineLink({
  apiName: "fabricationSealedBy",
  one: {
    object: objReactorFabricationRecord,
    metadata: {
      apiName: "closureRecords",
      displayName: "closureRecords",
      pluralDisplayName: "closureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReactorClosureRecord,
    metadata: {
      apiName: "fabricationRecord",
      displayName: "fabricationRecord",
      pluralDisplayName: "fabricationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportEmitsDatom = defineLink({
  apiName: "reportEmitsDatom",
  one: {
    object: objEfficiencyAnalysisReport,
    metadata: {
      apiName: "datomRecords",
      displayName: "datomRecords",
      pluralDisplayName: "datomRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatomRecord,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hydrogenElectrolysisDesignToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hydrogenElectrolysisDesignGovernedRecords",
      displayName: "hydrogenElectrolysisDesignGovernedRecords",
      pluralDisplayName: "hydrogenElectrolysisDesignGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReactorDesignCandidate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hydrogenElectrolysisDesignToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hydrogenElectrolysisDesignDomainItems",
      displayName: "hydrogenElectrolysisDesignDomainItems",
      pluralDisplayName: "hydrogenElectrolysisDesignDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReactorDesignCandidate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateElectrolysisRun = defineCreateObjectAction({
  objectType: objElectrolysisRunRecord,
  apiName: "initiate-electrolysis-run",
  displayName: "Initiate Electrolysis Run",
  description: "Initiates a simulated electrolysis run against a reactor design candidate using the SHA-pinned Kami Engine simulator interface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    simulatorShaPin: reqStr(),
    hydrogenOutputLitersPerHour: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRankElectrolysisCandidates = defineCreateObjectAction({
  objectType: objReactorDesignCandidate,
  apiName: "rank-electrolysis-candidates",
  displayName: "Rank Electrolysis Candidates",
  description: "Ranks low-temperature water electrolysis candidates by computing a composite efficiency score and updating the rankScore property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateName: reqStr(),
    electrolyteType: reqStr(),
    operatingTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateEfficiencyReport = defineCreateObjectAction({
  objectType: objEfficiencyAnalysisReport,
  apiName: "generate-efficiency-report",
  displayName: "Generate Efficiency Report",
  description: "Generates a comparison report text and overall efficiency metrics across all evaluated reactor design candidates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportText: reqStr(),
    overallEfficiencyPercent: reqDbl(),
    candidatesEvaluated: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealReactorClosure = defineCreateObjectAction({
  objectType: objReactorClosureRecord,
  apiName: "seal-reactor-closure",
  displayName: "Seal Reactor Closure",
  description: "Applies a containment seal to a fabricated reactor, recording seal pressure and marking the closure as sealed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    closureSealId: reqStr(),
    sealPressurePa: reqDbl(),
    isSealed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitKotobaDatoms = defineCreateObjectAction({
  objectType: objKotobaDatomRecord,
  apiName: "emit-kotoba-datoms",
  displayName: "Emit Kotoba Datoms",
  description: "Emits datom-style records for Kotoba S-form knowledge graph ingestion from efficiency analysis results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomAttribute: reqStr(),
    datomValue: reqStr(),
    datomTxId: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
