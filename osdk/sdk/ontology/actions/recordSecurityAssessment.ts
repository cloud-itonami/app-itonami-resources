import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSecurityAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPlatformExpansion: {
      displayName: 'IsPlatformExpansion';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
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
    riskScore: {
      displayName: 'RiskScore';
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
    vendorEntityId: {
      displayName: 'VendorEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates riskScore and lastAssessedAt on a CybersecurityProduct based on the latest threat intelligence feed.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPlatformExpansion?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorEntityId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates riskScore and lastAssessedAt on a CybersecurityProduct based on the latest threat intelligence feed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSecurityAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSecurityAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates riskScore and lastAssessedAt on a CybersecurityProduct based on the latest threat intelligence feed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPlatformExpansion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorEntityId
 */
export interface recordSecurityAssessment extends ActionDefinition<recordSecurityAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSecurityAssessment';
    description: 'Updates riskScore and lastAssessedAt on a CybersecurityProduct based on the latest threat intelligence feed.';
    displayName: 'Record Security Assessment';
    modifiedEntities: {
      CybersecurityProduct: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSecurityAssessment.ParamsDefinition;
    rid: 'ri.action.record-security-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-security-assessment';

    signatures: recordSecurityAssessment.Signatures;
  };
  apiName: 'recordSecurityAssessment';
  type: 'action';
  unsanitizedApiName: 'record-security-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSecurityAssessment: recordSecurityAssessment = {
  apiName: 'recordSecurityAssessment',
  type: 'action',
  unsanitizedApiName: 'record-security-assessment',
  osdkMetadata: $osdkMetadata,
};
