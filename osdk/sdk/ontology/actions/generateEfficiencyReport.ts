import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateEfficiencyReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidatesEvaluated: {
      displayName: 'CandidatesEvaluated';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    overallEfficiencyPercent: {
      displayName: 'OverallEfficiencyPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reportText: {
      displayName: 'ReportText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generates a comparison report text and overall efficiency metrics across all evaluated reactor design candidates.
   */
  export interface Params {
    readonly candidatesEvaluated: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly overallEfficiencyPercent: ActionParam.PrimitiveType<'double'>;

    readonly reportText: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a comparison report text and overall efficiency metrics across all evaluated reactor design candidates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateEfficiencyReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateEfficiencyReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a comparison report text and overall efficiency metrics across all evaluated reactor design candidates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} candidatesEvaluated
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} overallEfficiencyPercent
 * @param {ActionParam.PrimitiveType<"string">} reportText
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateEfficiencyReport extends ActionDefinition<generateEfficiencyReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateEfficiencyReport';
    description: 'Generates a comparison report text and overall efficiency metrics across all evaluated reactor design candidates.';
    displayName: 'Generate Efficiency Report';
    modifiedEntities: {
      EfficiencyAnalysisReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateEfficiencyReport.ParamsDefinition;
    rid: 'ri.action.generate-efficiency-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-efficiency-report';

    signatures: generateEfficiencyReport.Signatures;
  };
  apiName: 'generateEfficiencyReport';
  type: 'action';
  unsanitizedApiName: 'generate-efficiency-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateEfficiencyReport: generateEfficiencyReport = {
  apiName: 'generateEfficiencyReport',
  type: 'action',
  unsanitizedApiName: 'generate-efficiency-report',
  osdkMetadata: $osdkMetadata,
};
