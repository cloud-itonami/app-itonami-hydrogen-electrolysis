import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rankElectrolysisCandidates {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateName: {
      displayName: 'CandidateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    electrolyteType: {
      displayName: 'ElectrolyteType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatingTemperatureCelsius: {
      displayName: 'OperatingTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rankScore: {
      displayName: 'RankScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stackCount: {
      displayName: 'StackCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Ranks low-temperature water electrolysis candidates by computing a composite efficiency score and updating the rankScore property.
   */
  export interface Params {
    readonly candidateName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly electrolyteType: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatingTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly rankScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stackCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ranks low-temperature water electrolysis candidates by computing a composite efficiency score and updating the rankScore property.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rankElectrolysisCandidates.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rankElectrolysisCandidates.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ranks low-temperature water electrolysis candidates by computing a composite efficiency score and updating the rankScore property.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} candidateName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} electrolyteType
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} operatingTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"double">} [rankScore]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [stackCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rankElectrolysisCandidates extends ActionDefinition<rankElectrolysisCandidates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rankElectrolysisCandidates';
    description: 'Ranks low-temperature water electrolysis candidates by computing a composite efficiency score and updating the rankScore property.';
    displayName: 'Rank Electrolysis Candidates';
    modifiedEntities: {
      ReactorDesignCandidate: {
        created: true;
        modified: false;
      };
    };
    parameters: rankElectrolysisCandidates.ParamsDefinition;
    rid: 'ri.action.rank-electrolysis-candidates';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rank-electrolysis-candidates';

    signatures: rankElectrolysisCandidates.Signatures;
  };
  apiName: 'rankElectrolysisCandidates';
  type: 'action';
  unsanitizedApiName: 'rank-electrolysis-candidates';
  osdkMetadata: typeof $osdkMetadata;
}

export const rankElectrolysisCandidates: rankElectrolysisCandidates = {
  apiName: 'rankElectrolysisCandidates',
  type: 'action',
  unsanitizedApiName: 'rank-electrolysis-candidates',
  osdkMetadata: $osdkMetadata,
};
