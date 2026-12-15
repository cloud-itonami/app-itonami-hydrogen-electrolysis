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
    candidateId: {
      displayName: 'CandidateId';
      multiplicity: false;
      nullable: false;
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
    isLowTemperature: {
      displayName: 'IsLowTemperature';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatingTemperatureCelsius: {
      displayName: 'OperatingTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Re-ranks low-temperature water electrolysis candidates based on latest simulation results and updates the lastEvaluatedAt timestamp.
   */
  export interface Params {
    readonly candidateId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly electrolyteType: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLowTemperature?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatingTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly stackCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-ranks low-temperature water electrolysis candidates based on latest simulation results and updates the lastEvaluatedAt timestamp.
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
 * Re-ranks low-temperature water electrolysis candidates based on latest simulation results and updates the lastEvaluatedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} candidateId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} electrolyteType
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLowTemperature]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"double">} operatingTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"integer">} [stackCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rankElectrolysisCandidates extends ActionDefinition<rankElectrolysisCandidates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rankElectrolysisCandidates';
    description: 'Re-ranks low-temperature water electrolysis candidates based on latest simulation results and updates the lastEvaluatedAt timestamp.';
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
