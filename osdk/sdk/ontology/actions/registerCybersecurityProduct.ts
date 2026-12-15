import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCybersecurityProduct {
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
    isPlatformExpansion: {
      displayName: 'IsPlatformExpansion';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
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
    releaseDate: {
      displayName: 'ReleaseDate';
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new cybersecurity product entry with initial maturity level and vendor association.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPlatformExpansion: ActionParam.PrimitiveType<'boolean'>;

    readonly maturityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly releaseDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new cybersecurity product entry with initial maturity level and vendor association.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCybersecurityProduct.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCybersecurityProduct.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new cybersecurity product entry with initial maturity level and vendor association.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isPlatformExpansion
 * @param {ActionParam.PrimitiveType<"string">} [maturityLevel]
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"timestamp">} [releaseDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface registerCybersecurityProduct extends ActionDefinition<registerCybersecurityProduct.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCybersecurityProduct';
    description: 'Creates a new cybersecurity product entry with initial maturity level and vendor association.';
    displayName: 'Register Cybersecurity Product';
    modifiedEntities: {
      CybersecurityProduct: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCybersecurityProduct.ParamsDefinition;
    rid: 'ri.action.register-cybersecurity-product';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cybersecurity-product';

    signatures: registerCybersecurityProduct.Signatures;
  };
  apiName: 'registerCybersecurityProduct';
  type: 'action';
  unsanitizedApiName: 'register-cybersecurity-product';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCybersecurityProduct: registerCybersecurityProduct = {
  apiName: 'registerCybersecurityProduct',
  type: 'action',
  unsanitizedApiName: 'register-cybersecurity-product',
  osdkMetadata: $osdkMetadata,
};
