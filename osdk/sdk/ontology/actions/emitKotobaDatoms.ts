import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitKotobaDatoms {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomId: {
      displayName: 'DatomId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    predicateKeyword: {
      displayName: 'PredicateKeyword';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subjectEid: {
      displayName: 'SubjectEid';
      multiplicity: false;
      nullable: false;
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
   * Emits datom-style records from the analysis report for knowledge graph ingestion and deploy dry-run validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly predicateKeyword: ActionParam.PrimitiveType<'string'>;

    readonly subjectEid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits datom-style records from the analysis report for knowledge graph ingestion and deploy dry-run validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitKotobaDatoms.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitKotobaDatoms.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits datom-style records from the analysis report for knowledge graph ingestion and deploy dry-run validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} predicateKeyword
 * @param {ActionParam.PrimitiveType<"string">} subjectEid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitKotobaDatoms extends ActionDefinition<emitKotobaDatoms.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitKotobaDatoms';
    description: 'Emits datom-style records from the analysis report for knowledge graph ingestion and deploy dry-run validation.';
    displayName: 'Emit Kotoba Datoms';
    modifiedEntities: {
      KotobaDatomRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: emitKotobaDatoms.ParamsDefinition;
    rid: 'ri.action.emit-kotoba-datoms';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-kotoba-datoms';

    signatures: emitKotobaDatoms.Signatures;
  };
  apiName: 'emitKotobaDatoms';
  type: 'action';
  unsanitizedApiName: 'emit-kotoba-datoms';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitKotobaDatoms: emitKotobaDatoms = {
  apiName: 'emitKotobaDatoms',
  type: 'action',
  unsanitizedApiName: 'emit-kotoba-datoms',
  osdkMetadata: $osdkMetadata,
};
