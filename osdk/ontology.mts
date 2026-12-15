import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-resources under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCrawledPage = defineObject({
  apiName: "CrawledPage",
  displayName: "Crawled Page",
  pluralDisplayName: "Crawled Pages",
  description: "A single web page harvested by the crawl pipeline and stored as a JSON-LD entity under content/crawl/page/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    harvestedAt: ts(),
    contentHash: str(),
    isPublished: bool(),
    wordCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawlSite = defineObject({
  apiName: "CrawlSite",
  displayName: "Crawl Site",
  pluralDisplayName: "Crawl Sites",
  description: "A target website registered for crawling, represented by a JSON-LD file under content/crawl/site/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    crawlDepth: int(),
    isActive: bool(),
    lastCrawledAt: ts(),
    robotsPolicy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawlJob = defineObject({
  apiName: "CrawlJob",
  displayName: "Crawl Job",
  pluralDisplayName: "Crawl Jobs",
  description: "A single execution of the crawl pipeline, stored as a JSON-LD file under content/crawl/job/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    pagesHarvested: int(),
    status: str(),
    errorCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceBundle = defineObject({
  apiName: "ComplianceBundle",
  displayName: "Compliance Bundle",
  pluralDisplayName: "Compliance Bundles",
  description: "A curated collection of legal rules and statutes grouped by jurisdiction and topic, stored under content/legal/compliance-bundles/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    topicLabel: str(),
    version: str(),
    ruleCount: int(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCybersecurityProduct = defineObject({
  apiName: "CybersecurityProduct",
  displayName: "Cybersecurity Product",
  pluralDisplayName: "Cybersecurity Products",
  description: "A security product or platform capability tracked under content/cybersecurity/products/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    vendorName: str(),
    isPlatformExpansion: bool(),
    releaseDate: ts(),
    maturityLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalJurisdiction = defineObject({
  apiName: "LegalJurisdiction",
  displayName: "Legal Jurisdiction",
  pluralDisplayName: "Legal Jurisdictions",
  description: "A legal jurisdiction directory entry under content/legal/ with associated laws and data sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    lawCount: int(),
    hasCaseLaw: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteContainsPage = defineLink({
  apiName: "siteContainsPage",
  one: {
    object: objCrawlSite,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawledPage,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJobHarvestedPage = defineLink({
  apiName: "jobHarvestedPage",
  one: {
    object: objCrawlJob,
    metadata: {
      apiName: "harvestedPages",
      displayName: "harvestedPages",
      pluralDisplayName: "harvestedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawledPage,
    metadata: {
      apiName: "harvestingJob",
      displayName: "harvestingJob",
      pluralDisplayName: "harvestingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionHostsBundle = defineLink({
  apiName: "jurisdictionHostsBundle",
  one: {
    object: objLegalJurisdiction,
    metadata: {
      apiName: "complianceBundles",
      displayName: "complianceBundles",
      pluralDisplayName: "complianceBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceBundle,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductBelongsToVendor = defineLink({
  apiName: "productBelongsToVendor",
  one: {
    object: objCybersecurityProduct,
    metadata: {
      apiName: "sourceSites",
      displayName: "sourceSites",
      pluralDisplayName: "sourceSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawlSite,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBundleReferencesJurisdiction = defineLink({
  apiName: "bundleReferencesJurisdiction",
  one: {
    object: objComplianceBundle,
    metadata: {
      apiName: "referencedJurisdictions",
      displayName: "referencedJurisdictions",
      pluralDisplayName: "referencedJurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalJurisdiction,
    metadata: {
      apiName: "referencingBundle",
      displayName: "referencingBundle",
      pluralDisplayName: "referencingBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromotePageToPublic = defineCreateObjectAction({
  objectType: objCrawledPage,
  apiName: "promote-page-to-public",
  displayName: "Promote Page to Public",
  description: "Marks a crawled page as published and triggers sync to the public resources endpoint at resources.itonami.cloud.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    harvestedAt: reqTs(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQueueSiteForCrawl = defineCreateObjectAction({
  objectType: objCrawlSite,
  apiName: "queue-site-for-crawl",
  displayName: "Queue Site for Crawl",
  description: "Activates a crawl site and enqueues it for the next scheduled crawl job execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    crawlDepth: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeCrawlJob = defineCreateObjectAction({
  objectType: objCrawlJob,
  apiName: "finalize-crawl-job",
  displayName: "Finalize Crawl Job",
  description: "Closes a running crawl job, records the completion timestamp, and tallies final harvest statistics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    pagesHarvested: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishComplianceBundle = defineCreateObjectAction({
  objectType: objComplianceBundle,
  apiName: "publish-compliance-bundle",
  displayName: "Publish Compliance Bundle",
  description: "Publishes a new or updated compliance bundle version to the legal data distribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    topicLabel: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCybersecurityProduct = defineCreateObjectAction({
  objectType: objCybersecurityProduct,
  apiName: "register-cybersecurity-product",
  displayName: "Register Cybersecurity Product",
  description: "Creates a new cybersecurity product entry with initial maturity level and vendor association.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productName: reqStr(),
    vendorName: reqStr(),
    isPlatformExpansion: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
