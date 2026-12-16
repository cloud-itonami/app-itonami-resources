<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-resources — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-resources-v1`
- **Display Name**: ITONAMI Resource Crawl Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiResourceCrawlToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiResourceCrawlToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CrawlJob` (PK: `entityId`) — A scheduled or ad-hoc crawl execution targeting one or more sites, producing page-level resource entities.
- `CrawledPage` (PK: `entityId`) — A single harvested web page stored as a JSON-LD resource entity under content/crawl/page/.
- `CrawlSite` (PK: `entityId`) — A target website registered for crawling, represented as a JSON-LD entity under content/crawl/site/.
- `ComplianceBundle` (PK: `entityId`) — A curated set of legal rules and jurisdictional constraints stored under content/legal/compliance-bundles/.
- `CybersecurityProduct` (PK: `entityId`) — A security or intelligence product entity stored under content/cybersecurity/products/.
- `LegalRule` (PK: `entityId`) — An individual legal statute or regulation stored under content/legal/{country}/laws.jsonld.
