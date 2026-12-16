export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resources" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resources-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiresourcecrawl" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResources" as const;
export const ONTOLOGY_DISPLAY_NAME = "ITONAMI Resource Crawl Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the ITONAMI public resource repository covering crawl jobs, crawled pages, site targets, legal compliance bundles, and cybersecurity intelligence artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiResourceCrawlToRepositoryAnchor",
    "fromObject": "CrawlJob",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiResourceCrawlToCanonicalParent",
    "fromObject": "CrawlJob",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-resource-crawl-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrawlJob": "entityId",
  "CrawledPage": "entityId",
  "CrawlSite": "entityId",
  "ComplianceBundle": "entityId",
  "CybersecurityProduct": "entityId",
  "LegalRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-crawl-job": {
    "objectType": "CrawlJob",
    "primaryKey": "entityId"
  },
  "publish-crawled-page": {
    "objectType": "CrawledPage",
    "primaryKey": "entityId"
  },
  "activate-compliance-bundle": {
    "objectType": "ComplianceBundle",
    "primaryKey": "entityId"
  },
  "deactivate-crawl-site": {
    "objectType": "CrawlSite",
    "primaryKey": "entityId"
  },
  "record-security-assessment": {
    "objectType": "CybersecurityProduct",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
