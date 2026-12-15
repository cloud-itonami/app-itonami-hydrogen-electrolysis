import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealReactorClosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closedAt: {
      displayName: 'ClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    closureId: {
      displayName: 'ClosureId';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leakTestResult: {
      displayName: 'LeakTestResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sealPressurePa: {
      displayName: 'SealPressurePa';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a fabricated reactor as sealed after leak integrity testing and records the seal pressure.
   */
  export interface Params {
    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly closureId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leakTestResult: ActionParam.PrimitiveType<'string'>;

    readonly sealPressurePa: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a fabricated reactor as sealed after leak integrity testing and records the seal pressure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealReactorClosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealReactorClosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a fabricated reactor as sealed after leak integrity testing and records the seal pressure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"string">} closureId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"string">} leakTestResult
 * @param {ActionParam.PrimitiveType<"double">} sealPressurePa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealReactorClosure extends ActionDefinition<sealReactorClosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealReactorClosure';
    description: 'Marks a fabricated reactor as sealed after leak integrity testing and records the seal pressure.';
    displayName: 'Seal Reactor Closure';
    modifiedEntities: {
      ReactorClosureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: sealReactorClosure.ParamsDefinition;
    rid: 'ri.action.seal-reactor-closure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-reactor-closure';

    signatures: sealReactorClosure.Signatures;
  };
  apiName: 'sealReactorClosure';
  type: 'action';
  unsanitizedApiName: 'seal-reactor-closure';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealReactorClosure: sealReactorClosure = {
  apiName: 'sealReactorClosure',
  type: 'action',
  unsanitizedApiName: 'seal-reactor-closure',
  osdkMetadata: $osdkMetadata,
};
