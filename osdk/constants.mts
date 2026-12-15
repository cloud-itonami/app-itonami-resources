export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resources" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resources-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiresourceregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResources" as const;
export const ONTOLOGY_DISPLAY_NAME = "ITONAMI Resource Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ITONAMI public resource repository covering crawled pages, sites, legal compliance bundles, cybersecurity products, and crawl job orchestration." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-resource-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrawledPage": "entityId",
  "CrawlSite": "entityId",
  "CrawlJob": "entityId",
  "ComplianceBundle": "entityId",
  "CybersecurityProduct": "entityId",
  "LegalJurisdiction": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-page-to-public": {
    "objectType": "CrawledPage",
    "primaryKey": "entityId"
  },
  "queue-site-for-crawl": {
    "objectType": "CrawlSite",
    "primaryKey": "entityId"
  },
  "finalize-crawl-job": {
    "objectType": "CrawlJob",
    "primaryKey": "entityId"
  },
  "publish-compliance-bundle": {
    "objectType": "ComplianceBundle",
    "primaryKey": "entityId"
  },
  "register-cybersecurity-product": {
    "objectType": "CybersecurityProduct",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
