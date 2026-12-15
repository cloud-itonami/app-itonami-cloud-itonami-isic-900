import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmPerformerSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callTime: {
      displayName: 'CallTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    performerName: {
      displayName: 'PerformerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rehearsalRoom: {
      displayName: 'RehearsalRoom';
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
   * Marks a performer schedule record as confirmed, recording the performer's attendance acceptance.
   */
  export interface Params {
    readonly callTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly performerName: ActionParam.PrimitiveType<'string'>;

    readonly rehearsalRoom: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a performer schedule record as confirmed, recording the performer's attendance acceptance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmPerformerSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmPerformerSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a performer schedule record as confirmed, recording the performer's attendance acceptance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} callTime
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} performerName
 * @param {ActionParam.PrimitiveType<"string">} rehearsalRoom
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmPerformerSchedule extends ActionDefinition<confirmPerformerSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmPerformerSchedule';
    description: "Marks a performer schedule record as confirmed, recording the performer's attendance acceptance.";
    displayName: 'Confirm Performer Schedule';
    modifiedEntities: {
      PerformerSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmPerformerSchedule.ParamsDefinition;
    rid: 'ri.action.confirm-performer-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-performer-schedule';

    signatures: confirmPerformerSchedule.Signatures;
  };
  apiName: 'confirmPerformerSchedule';
  type: 'action';
  unsanitizedApiName: 'confirm-performer-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmPerformerSchedule: confirmPerformerSchedule = {
  apiName: 'confirmPerformerSchedule',
  type: 'action',
  unsanitizedApiName: 'confirm-performer-schedule',
  osdkMetadata: $osdkMetadata,
};
