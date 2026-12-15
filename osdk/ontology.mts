import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hydrogen-electrolysis under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReactorDesignCandidate = defineObject({
  apiName: "ReactorDesignCandidate",
  displayName: "Reactor Design Candidate",
  pluralDisplayName: "Reactor Design Candidates",
  description: "A ranked low-temperature water electrolysis candidate evaluated by the deterministic design-comparison actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    candidateId: str(),
    electrolyteType: str(),
    operatingTemperatureCelsius: dbl(),
    stackCount: int(),
    isLowTemperature: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReactorFabricationRecord = defineObject({
  apiName: "ReactorFabricationRecord",
  displayName: "Reactor Fabrication Record",
  pluralDisplayName: "Reactor Fabrication Records",
  description: "Artifact produced by the reactor_fab method documenting fabrication steps and material provenance for a reactor design.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fabricationId: str(),
    materialSpec: str(),
    weldSeamCount: int(),
    fabricationCompletedAt: ts(),
    isQualityPass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReactorClosureRecord = defineObject({
  apiName: "ReactorClosureRecord",
  displayName: "Reactor Closure Record",
  pluralDisplayName: "Reactor Closure Records",
  description: "Artifact produced by the reactor_closure method documenting the sealed state of a fabricated reactor vessel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    closureId: str(),
    sealPressurePa: dbl(),
    leakTestResult: str(),
    closedAt: ts(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objElectrolysisRunRecord = defineObject({
  apiName: "ElectrolysisRunRecord",
  displayName: "Electrolysis Run Record",
  pluralDisplayName: "Electrolysis Run Records",
  description: "Artifact produced by the electrolysis method capturing a deterministic simulation run of hydrogen generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    hydrogenOutputLitersPerHour: dbl(),
    powerConsumptionKw: dbl(),
    runStartedAt: ts(),
    isSimulationComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEfficiencyAnalysisReport = defineObject({
  apiName: "EfficiencyAnalysisReport",
  displayName: "Efficiency Analysis Report",
  pluralDisplayName: "Efficiency Analysis Reports",
  description: "Artifact produced by the analyze method ranking and comparing electrolysis efficiency across design candidates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    overallEfficiencyPercent: dbl(),
    candidateRanking: str(),
    generatedAt: ts(),
    isCanonicalOutput: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatomRecord = defineObject({
  apiName: "KotobaDatomRecord",
  displayName: "Kotoba Datom Record",
  pluralDisplayName: "Kotoba Datom Records",
  description: "A datom-style record emitted by the kotoba layer for deploy dry-run and knowledge graph ingestion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomId: str(),
    subjectEid: str(),
    predicateKeyword: str(),
    emittedAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCandidateHasFabrication = defineLink({
  apiName: "candidateHasFabrication",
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

export const linkFabricationHasClosure = defineLink({
  apiName: "fabricationHasClosure",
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

export const linkClosureHasElectrolysisRun = defineLink({
  apiName: "closureHasElectrolysisRun",
  one: {
    object: objReactorClosureRecord,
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
      apiName: "closureRecord",
      displayName: "closureRecord",
      pluralDisplayName: "closureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunContributesToAnalysis = defineLink({
  apiName: "runContributesToAnalysis",
  one: {
    object: objElectrolysisRunRecord,
    metadata: {
      apiName: "analysisReports",
      displayName: "analysisReports",
      pluralDisplayName: "analysisReports",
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

export const linkAnalysisEmitsDatoms = defineLink({
  apiName: "analysisEmitsDatoms",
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
      apiName: "analysisReport",
      displayName: "analysisReport",
      pluralDisplayName: "analysisReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRankElectrolysisCandidates = defineCreateObjectAction({
  objectType: objReactorDesignCandidate,
  apiName: "rank-electrolysis-candidates",
  displayName: "Rank Electrolysis Candidates",
  description: "Re-ranks low-temperature water electrolysis candidates based on latest simulation results and updates the lastEvaluatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateId: reqStr(),
    electrolyteType: reqStr(),
    operatingTemperatureCelsius: reqDbl(),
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
  description: "Marks a fabricated reactor as sealed after leak integrity testing and records the seal pressure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    closureId: reqStr(),
    sealPressurePa: reqDbl(),
    leakTestResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateElectrolysisRun = defineCreateObjectAction({
  objectType: objElectrolysisRunRecord,
  apiName: "initiate-electrolysis-run",
  displayName: "Initiate Electrolysis Run",
  description: "Creates a new deterministic simulation run record for a sealed reactor closure and begins tracking hydrogen output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    hydrogenOutputLitersPerHour: reqDbl(),
    powerConsumptionKw: reqDbl(),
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
  description: "Aggregates all completed electrolysis runs into a canonical comparison report with ranked candidate output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    overallEfficiencyPercent: reqDbl(),
    candidateRanking: reqStr(),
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
  description: "Emits datom-style records from the analysis report for knowledge graph ingestion and deploy dry-run validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomId: reqStr(),
    subjectEid: reqStr(),
    predicateKeyword: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
