<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isic-900 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-900-v1`
- **Display Name**: ISIC-900 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isic900ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isic900ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isic900SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISIC-900).
- `Isic900ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.SangyoKeizaiBunrui.
- `Isic900CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISIC-900 concepts to external registries.
- `Isic900Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISIC-900.
