import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCrawlJob = defineObject({
  apiName: "CrawlJob",
  displayName: "Crawl Job",
  pluralDisplayName: "Crawl Jobs",
  description: "A scheduled or ad-hoc crawl execution targeting one or more sites, producing page-level resource entities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    startedAt: ts(),
    completedAt: ts(),
    pagesCollected: int(),
    successRate: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawledPage = defineObject({
  apiName: "CrawledPage",
  displayName: "Crawled Page",
  pluralDisplayName: "Crawled Pages",
  description: "A single harvested web page stored as a JSON-LD resource entity under content/crawl/page/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    httpStatus: int(),
    contentHash: str(),
    fetchedAt: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawlSite = defineObject({
  apiName: "CrawlSite",
  displayName: "Crawl Site",
  pluralDisplayName: "Crawl Sites",
  description: "A target website registered for crawling, represented as a JSON-LD entity under content/crawl/site/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    robotsTxtPath: str(),
    crawlDelayMs: int(),
    lastCrawledAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceBundle = defineObject({
  apiName: "ComplianceBundle",
  displayName: "Compliance Bundle",
  pluralDisplayName: "Compliance Bundles",
  description: "A curated set of legal rules and jurisdictional constraints stored under content/legal/compliance-bundles/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleName: str(),
    jurisdictionCode: str(),
    ruleCount: int(),
    effectiveFrom: ts(),
    isEnforced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCybersecurityProduct = defineObject({
  apiName: "CybersecurityProduct",
  displayName: "Cybersecurity Product",
  pluralDisplayName: "Cybersecurity Products",
  description: "A security or intelligence product entity stored under content/cybersecurity/products/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    vendorEntityId: str(),
    riskScore: dbl(),
    lastAssessedAt: ts(),
    isPlatformExpansion: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalRule = defineObject({
  apiName: "LegalRule",
  displayName: "Legal Rule",
  pluralDisplayName: "Legal Rules",
  description: "An individual legal statute or regulation stored under content/legal/{country}/laws.jsonld.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    jurisdictionCode: str(),
    effectiveDate: ts(),
    isLandmarkCase: bool(),
    sourceUrl: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducedPages = defineLink({
  apiName: "producedPages",
  one: {
    object: objCrawlJob,
    metadata: {
      apiName: "producedPages",
      displayName: "producedPages",
      pluralDisplayName: "producedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawledPage,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsSite = defineLink({
  apiName: "targetsSite",
  one: {
    object: objCrawlJob,
    metadata: {
      apiName: "targetSites",
      displayName: "targetSites",
      pluralDisplayName: "targetSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawlSite,
    metadata: {
      apiName: "targetingJobs",
      displayName: "targetingJobs",
      pluralDisplayName: "targetingJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByBundle = defineLink({
  apiName: "governedByBundle",
  one: {
    object: objCrawlSite,
    metadata: {
      apiName: "governingBundles",
      displayName: "governingBundles",
      pluralDisplayName: "governingBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceBundle,
    metadata: {
      apiName: "governedSites",
      displayName: "governedSites",
      pluralDisplayName: "governedSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsRule = defineLink({
  apiName: "containsRule",
  one: {
    object: objComplianceBundle,
    metadata: {
      apiName: "containedRules",
      displayName: "containedRules",
      pluralDisplayName: "containedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalRule,
    metadata: {
      apiName: "containingBundle",
      displayName: "containingBundle",
      pluralDisplayName: "containingBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessesProduct = defineLink({
  apiName: "assessesProduct",
  one: {
    object: objCybersecurityProduct,
    metadata: {
      apiName: "assessedRules",
      displayName: "assessedRules",
      pluralDisplayName: "assessedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalRule,
    metadata: {
      apiName: "assessingProducts",
      displayName: "assessingProducts",
      pluralDisplayName: "assessingProducts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiResourceCrawlToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiResourceCrawlGovernedRecords",
      displayName: "itonamiResourceCrawlGovernedRecords",
      pluralDisplayName: "itonamiResourceCrawlGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawlJob,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiResourceCrawlToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiResourceCrawlDomainItems",
      displayName: "itonamiResourceCrawlDomainItems",
      pluralDisplayName: "itonamiResourceCrawlDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawlJob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateCrawlJob = defineCreateObjectAction({
  objectType: objCrawlJob,
  apiName: "initiate-crawl-job",
  displayName: "Initiate Crawl Job",
  description: "Creates a new CrawlJob record targeting specified CrawlSite entities, respecting robots.txt and crawl-delay policies.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishCrawledPage = defineCreateObjectAction({
  objectType: objCrawledPage,
  apiName: "publish-crawled-page",
  displayName: "Publish Crawled Page",
  description: "Marks a CrawledPage as published (isPublished=true) after validation digest check passes, pushing content to resources.itonami.cloud.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    httpStatus: reqInt(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceBundle = defineCreateObjectAction({
  objectType: objComplianceBundle,
  apiName: "activate-compliance-bundle",
  displayName: "Activate Compliance Bundle",
  description: "Sets isEnforced=true on a ComplianceBundle, triggering re-evaluation of all linked CrawlSites against contained LegalRules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleName: reqStr(),
    jurisdictionCode: reqStr(),
    ruleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateCrawlSite = defineCreateObjectAction({
  objectType: objCrawlSite,
  apiName: "deactivate-crawl-site",
  displayName: "Deactivate Crawl Site",
  description: "Sets isActive=false on a CrawlSite, halting all future crawl jobs that target this site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    robotsTxtPath: reqStr(),
    crawlDelayMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSecurityAssessment = defineCreateObjectAction({
  objectType: objCybersecurityProduct,
  apiName: "record-security-assessment",
  displayName: "Record Security Assessment",
  description: "Updates riskScore and lastAssessedAt on a CybersecurityProduct based on the latest threat intelligence feed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productName: reqStr(),
    vendorEntityId: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
