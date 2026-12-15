import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateElectrolysisRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hydrogenOutputLitersPerHour: {
      displayName: 'HydrogenOutputLitersPerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isSimulationComplete: {
      displayName: 'IsSimulationComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    powerConsumptionKw: {
      displayName: 'PowerConsumptionKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStartedAt: {
      displayName: 'RunStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new deterministic simulation run record for a sealed reactor closure and begins tracking hydrogen output.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hydrogenOutputLitersPerHour: ActionParam.PrimitiveType<'double'>;

    readonly isSimulationComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly powerConsumptionKw: ActionParam.PrimitiveType<'double'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly runStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new deterministic simulation run record for a sealed reactor closure and begins tracking hydrogen output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateElectrolysisRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateElectrolysisRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new deterministic simulation run record for a sealed reactor closure and begins tracking hydrogen output.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hydrogenOutputLitersPerHour
 * @param {ActionParam.PrimitiveType<"boolean">} [isSimulationComplete]
 * @param {ActionParam.PrimitiveType<"double">} powerConsumptionKw
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} [runStartedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateElectrolysisRun extends ActionDefinition<initiateElectrolysisRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateElectrolysisRun';
    description: 'Creates a new deterministic simulation run record for a sealed reactor closure and begins tracking hydrogen output.';
    displayName: 'Initiate Electrolysis Run';
    modifiedEntities: {
      ElectrolysisRunRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateElectrolysisRun.ParamsDefinition;
    rid: 'ri.action.initiate-electrolysis-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-electrolysis-run';

    signatures: initiateElectrolysisRun.Signatures;
  };
  apiName: 'initiateElectrolysisRun';
  type: 'action';
  unsanitizedApiName: 'initiate-electrolysis-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateElectrolysisRun: initiateElectrolysisRun = {
  apiName: 'initiateElectrolysisRun',
  type: 'action',
  unsanitizedApiName: 'initiate-electrolysis-run',
  osdkMetadata: $osdkMetadata,
};
