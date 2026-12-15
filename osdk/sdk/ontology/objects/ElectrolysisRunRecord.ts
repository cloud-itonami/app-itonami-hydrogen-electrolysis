import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReactorClosureRecord } from './ReactorClosureRecord.js';
import type { EfficiencyAnalysisReport } from './EfficiencyAnalysisReport.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ElectrolysisRunRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hydrogenOutputLitersPerHour'
    | 'isSimulationComplete'
    | 'powerConsumptionKw'
    | 'runId'
    | 'runStartedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly analysisReports: EfficiencyAnalysisReport.ObjectSet;
    readonly closureRecord: $SingleLinkAccessor<ReactorClosureRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HydrogenOutputLitersPerHour'
     */
    readonly hydrogenOutputLitersPerHour: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSimulationComplete'
     */
    readonly isSimulationComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PowerConsumptionKw'
     */
    readonly powerConsumptionKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunStartedAt'
     */
    readonly runStartedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ElectrolysisRunRecord, ElectrolysisRunRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ElectrolysisRunRecord.Props = keyof ElectrolysisRunRecord.Props,
  > = $Osdk.Instance<ElectrolysisRunRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ElectrolysisRunRecord.Props = keyof ElectrolysisRunRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ElectrolysisRunRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ElectrolysisRunRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ElectrolysisRunRecord.ObjectSet;
    props: ElectrolysisRunRecord.Props;
    linksType: ElectrolysisRunRecord.Links;
    strictProps: ElectrolysisRunRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ElectrolysisRunRecord';
    description: 'Artifact produced by the electrolysis method capturing a deterministic simulation run of hydrogen generation.';
    displayName: 'Electrolysis Run Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      analysisReports: $ObjectMetadata.Link<EfficiencyAnalysisReport, true>;
      closureRecord: $ObjectMetadata.Link<ReactorClosureRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HydrogenOutputLitersPerHour'
       */
      hydrogenOutputLitersPerHour: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSimulationComplete'
       */
      isSimulationComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PowerConsumptionKw'
       */
      powerConsumptionKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunStartedAt'
       */
      runStartedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ElectrolysisRunRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ElectrolysisRunRecord = {
  type: 'object',
  apiName: 'ElectrolysisRunRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ElectrolysisRunRecord',
  },
} satisfies ElectrolysisRunRecord & { internalDoNotUseMetadata: { rid: string } } as ElectrolysisRunRecord;
