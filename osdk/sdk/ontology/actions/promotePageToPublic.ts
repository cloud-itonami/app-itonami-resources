import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promotePageToPublic {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentHash: {
      displayName: 'ContentHash';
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
    harvestedAt: {
      displayName: 'HarvestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Marks a crawled page as published and triggers sync to the public resources endpoint at resources.itonami.cloud.
   */
  export interface Params {
    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a crawled page as published and triggers sync to the public resources endpoint at resources.itonami.cloud.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promotePageToPublic.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promotePageToPublic.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a crawled page as published and triggers sync to the public resources endpoint at resources.itonami.cloud.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [wordCount]
 */
export interface promotePageToPublic extends ActionDefinition<promotePageToPublic.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promotePageToPublic';
    description: 'Marks a crawled page as published and triggers sync to the public resources endpoint at resources.itonami.cloud.';
    displayName: 'Promote Page to Public';
    modifiedEntities: {
      CrawledPage: {
        created: true;
        modified: false;
      };
    };
    parameters: promotePageToPublic.ParamsDefinition;
    rid: 'ri.action.promote-page-to-public';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-page-to-public';

    signatures: promotePageToPublic.Signatures;
  };
  apiName: 'promotePageToPublic';
  type: 'action';
  unsanitizedApiName: 'promote-page-to-public';
  osdkMetadata: typeof $osdkMetadata;
}

export const promotePageToPublic: promotePageToPublic = {
  apiName: 'promotePageToPublic',
  type: 'action',
  unsanitizedApiName: 'promote-page-to-public',
  osdkMetadata: $osdkMetadata,
};
