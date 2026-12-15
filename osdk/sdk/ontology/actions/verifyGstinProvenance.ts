import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyGstinProvenance {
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
      nullable: true;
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
    gstinId: {
      displayName: 'GstinId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUnverified: {
      displayName: 'IsUnverified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Fetches and validates the source URL for a GSTIN verification record, updating verification status and retrievedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gstinId: ActionParam.PrimitiveType<'string'>;

    readonly isUnverified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retrievedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fetches and validates the source URL for a GSTIN verification record, updating verification status and retrievedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyGstinProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyGstinProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Fetches and validates the source URL for a GSTIN verification record, updating verification status and retrievedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gstinId
 * @param {ActionParam.PrimitiveType<"boolean">} [isUnverified]
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievedAt
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 */
export interface verifyGstinProvenance extends ActionDefinition<verifyGstinProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyGstinProvenance';
    description: 'Fetches and validates the source URL for a GSTIN verification record, updating verification status and retrievedAt timestamp.';
    displayName: 'Verify GSTIN Provenance';
    modifiedEntities: {
      GstinVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyGstinProvenance.ParamsDefinition;
    rid: 'ri.action.verify-gstin-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-gstin-provenance';

    signatures: verifyGstinProvenance.Signatures;
  };
  apiName: 'verifyGstinProvenance';
  type: 'action';
  unsanitizedApiName: 'verify-gstin-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyGstinProvenance: verifyGstinProvenance = {
  apiName: 'verifyGstinProvenance',
  type: 'action',
  unsanitizedApiName: 'verify-gstin-provenance',
  osdkMetadata: $osdkMetadata,
};
