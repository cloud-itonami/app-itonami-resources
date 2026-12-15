import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace queueSiteForCrawl {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    crawlDepth: {
      displayName: 'CrawlDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainName: {
      displayName: 'DomainName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCrawledAt: {
      displayName: 'LastCrawledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotsPolicy: {
      displayName: 'RobotsPolicy';
      multiplicity: false;
      nullable: true;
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
   * Activates a crawl site and enqueues it for the next scheduled crawl job execution.
   */
  export interface Params {
    readonly crawlDepth: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCrawledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotsPolicy?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a crawl site and enqueues it for the next scheduled crawl job execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: queueSiteForCrawl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<queueSiteForCrawl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a crawl site and enqueues it for the next scheduled crawl job execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} crawlDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCrawledAt]
 * @param {ActionParam.PrimitiveType<"string">} [robotsPolicy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface queueSiteForCrawl extends ActionDefinition<queueSiteForCrawl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'queueSiteForCrawl';
    description: 'Activates a crawl site and enqueues it for the next scheduled crawl job execution.';
    displayName: 'Queue Site for Crawl';
    modifiedEntities: {
      CrawlSite: {
        created: true;
        modified: false;
      };
    };
    parameters: queueSiteForCrawl.ParamsDefinition;
    rid: 'ri.action.queue-site-for-crawl';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'queue-site-for-crawl';

    signatures: queueSiteForCrawl.Signatures;
  };
  apiName: 'queueSiteForCrawl';
  type: 'action';
  unsanitizedApiName: 'queue-site-for-crawl';
  osdkMetadata: typeof $osdkMetadata;
}

export const queueSiteForCrawl: queueSiteForCrawl = {
  apiName: 'queueSiteForCrawl',
  type: 'action',
  unsanitizedApiName: 'queue-site-for-crawl',
  osdkMetadata: $osdkMetadata,
};
