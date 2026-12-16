<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hydrogen-electrolysis — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hydrogen-electrolysis-v1`
- **Display Name**: Hydrogen Electrolysis Design Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hydrogenElectrolysisDesignToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hydrogenElectrolysisDesignToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ReactorDesignCandidate` (PK: `entityId`) — A ranked low-temperature water electrolysis reactor candidate evaluated by the deterministic comparison actor.
- `ElectrolysisRunRecord` (PK: `entityId`) — A record of a simulated electrolysis run initiated against a reactor design candidate.
- `EfficiencyAnalysisReport` (PK: `entityId`) — A generated report comparing hydrogen production efficiency across reactor candidates.
- `ReactorFabricationRecord` (PK: `entityId`) — A record tracking the fabrication process of a selected reactor design candidate.
- `ReactorClosureRecord` (PK: `entityId`) — A sealed closure record for a fabricated reactor, enforcing containment integrity.
- `KotobaDatomRecord` (PK: `entityId`) — A datom-style record emitted by the actor for Kotoba S-form knowledge graph ingestion.
