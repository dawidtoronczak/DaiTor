# SYNTAX Knowledge Architecture 0.1
Status: architecture specification / staged implementation
Date: 2026-12-11
Depends on: SYNTAX Blueprint 1.0, NETU Core 0.2, SYNTAX Data Model 0.1

## 1. Purpose

This document defines how SYNTAX organizes accumulated knowledge without flattening it into a list of notes. The architecture combines multiple complementary structures:

- hierarchical classification (catalogs, categories, subcategories, groups);
- graph/network relations across any branches;
- typed topologies and domain-specific structures;
- faceted indexes and search;
- source/provenance and epistemic status;
- versioned representations and transformations.

A knowledge object is stored once under a stable ID. It may appear in many catalog views and connect to many other objects. Catalog membership is not the same as a semantic relation.

## 2. Core distinction: object, classification, relation, view

1. KnowledgeNode: the actual concept, source, model, symbol, formula, historical claim, observation, hypothesis or project artifact.
2. CatalogPlacement: a navigational placement of a node in one or more taxonomies.
3. RelationEdge: a typed relation between two nodes, independent of their catalog locations.
4. Representation: a generated view (tree, graph, matrix, table, timeline, map, geometry, lexicon).
5. Source: a publication, text, URL, dataset, archive or direct observation supporting a statement.
6. ChangeEvent: an immutable record of edits and transformations.

Do not create duplicate knowledge nodes just because an item belongs in multiple catalogs. Create multiple CatalogPlacement records and RelationEdges.

## 3. Hierarchical catalog model

The catalog is a navigational tree or forest. A node may have multiple placements (polyhierarchy), but each placement has exactly one parent within its path.

Recommended hierarchy depth is not fixed. The following levels are descriptive roles, not mandatory fixed columns:

- Domain / catalogue
- Division / collection
- Category
- Subcategory
- Group
- Subgroup
- Structure / model
- Substructure / component
- Record / item

A catalogue may use fewer or more levels. Do not force every branch to have identical depth. Stable IDs identify each category; labels can evolve.

### 3.1 Initial top-level catalogues

The initial catalogue set below is a proposed navigation arrangement based on recovered project material. It does not replace the 12 Blueprint layers or 7 NETU perspectives.

1. LANGUAGES & SEMIOTICS
   - languages and language families
   - writing systems and scripts
   - phonetics, phonology and transliteration
   - lexicons, terms and etymologies
   - numerical-letter systems: gematria, isopsephy, abjad
2. SYMBOLIC SYSTEMS & HISTORY OF IDEAS
   - Qabalah and sefirotic traditions
   - Hermetic Qabalah and historical variants
   - Golden Dawn, Thoth, Mathers, Kircher, Crowley (separate variants)
   - Chaldean order and historical planetary correspondences
   - Egyptian, Hermetic, Alexandrian and Ptolemaic material
   - Sethian, Valentinian, Basilidian, Qumran, Nag Hammadi, Elephantine
   - Buddhist, Hindu, Sufi, Ismaili, Rosicrucian and other comparative corpora
3. MATHEMATICS & COMPUTATION
   - number systems and representations
   - balanced ternary and state spaces
   - arithmetic, algebra, analysis and number theory
   - vectors, matrices, operators and transformations
   - constants, sequences and series
   - coding, finite fields, cryptography and information theory
4. GEOMETRY & TOPOLOGY
   - dimensions, coordinate systems and axes
   - polyhedra: octahedron, cube, cuboctahedron, Platonic and Archimedean solids
   - symmetry, duality and projection
   - graph topology and network structures
   - Earth spheroid and geospatial projections
   - local horizons and concentric reference circles
   - spirals remain deferred, per prior decision
5. PHYSICAL SCIENCES
   - fundamental fields and particles
   - matter and atomic structure
   - energy and thermodynamics
   - electromagnetism and materials
6. LIFE SCIENCES
   - biology, cells, organisms, systems and processes
7. EARTH, PLANETARY SCIENCE & COSMOLOGY
   - Earth system and geodesy
   - Solar System and celestial mechanics
   - stars, galaxies and cosmological models
8. CHINESE CLASSICAL SYSTEMS
   - I Ching / Yi Jing
   - Luoshu
   - Wu Xing
   - yin-yang
   - historical commentaries and variants
   These remain separate corpora and are not merged into one synthetic matrix.
9. MODELS, COMPARISONS & SYNTHESIS
   - four-space model M1–M4 and centre C
   - model A/B/C (definitions unrecovered; placeholders only)
   - comparative matrices
   - cross-corpus correspondences
   - validated and unvalidated synthesis models
10. SYNTAX ENGINEERING & PROJECTS
    - SYNTAX Kernel and Mobile
    - AI Core
    - data model, import/export, persistence, synchronization
    - experiments, prototypes, projects and tasks

This is a navigation proposal, not a claim that these catalogues are complete or mutually exclusive. The 12 content layers remain the cross-cutting domain model.

## 4. The 12 cross-cutting content layers

Preserve the exact recovered Blueprint names and order:
I. Descriptive and linguistic
II. Symbolic and historical
III. Mathematical
IV. Geometry and topology
V. Relational
VI. Fundamental fields
VII. Structure of matter
VIII. Energetic and thermodynamic
IX. Electromagnetic and material
X. Biological
XI. Planetary and cosmic
XII. Integrative and applicative

A KnowledgeNode can have multiple layer_ids. A catalog category is not itself a layer. For example, a Chaldean-order record may be placed under Symbolic Systems & History of Ideas and carry layers II, III (if a numerical model is explicitly described), V (if relationally modelled), and XII (if used in an application). Layer assignments must be justified per record.

## 5. The seven NETU perspectives

Preserve seven perspectives as analytical lenses, not catalog branches and not the same thing as the 12 layers:

- PHYSICAL
- LOGICAL
- MENTAL
- PSYCHOLOGICAL
- SYMBOLIC
- SPIRITUAL
- META

Each analysis record can select one or more perspectives. Perspective-specific conclusions should remain distinguishable.

## 6. Network model and relation vocabulary

A graph can connect any nodes regardless of catalog placement or layer. Preserve the recovered relation codes:

Primary:
- STR — structural
- GEO — geometric
- MAT — mathematical
- PHY — physical
- SEM — semantic

Extended:
- HIS — historical
- CAU — causal
- ANA — analogical
- TRN — transformational

Each relation stores source/target, direction, state, evidence, rationale, provenance, confidence/epistemic status and rule version. The NETU ternary state semantics remain:
- +1 agreement/compatibility;
- 0 explicitly declared neutrality or unresolved comparison;
- -1 opposition/conflict;
- UNKNOWN = no evidence or no recorded determination.
0 must never be substituted for UNKNOWN.

Analogical similarity does not imply causation, common origin or physical equivalence.

## 7. Topology registry

Topology is not a single universal tree. A node or corpus can participate in several topology descriptions. Each topology is an explicit model with its own node set, edge set, constraints and provenance.

Initial topology types to support:
- TREE / HIERARCHY — parent-child classification;
- POLYTREE / POLYHIERARCHY — multiple placements while preserving acyclic parent paths;
- DIRECTED_GRAPH — directed relations;
- UNDIRECTED_GRAPH — symmetric relations;
- MULTIGRAPH — multiple distinct typed edges between the same nodes;
- BIPARTITE_GRAPH — two disjoint node classes and cross-class relations;
- MATRIX_RELATION — finite indexed relation matrix;
- LATTICE / PARTIAL_ORDER — only where order axioms are defined and validated;
- NETWORK — graph plus attributes, weights and metadata;
- GEOMETRIC_COMPLEX — vertices, edges, faces and incidence;
- POLYHEDRAL / DUAL_GRAPH — geometric adjacency and duality;
- HYPERGRAPH — one relation connecting more than two nodes;
- TEMPORAL_GRAPH — relations that change over time;
- FLOW / TRANSFORMATION_PIPELINE — ordered operations with inputs and outputs;
- MULTILAYER_NETWORK — same nodes/edges viewed in separate relation layers.

These are available model types, not assertions that every branch uses all of them. A topology instance must state its mathematical definition and validation rules. Do not call a structure a lattice, manifold or other mathematical object unless its defining properties are specified and tested.

## 8. Catalogue, relation and topology are different

Example: the concept “balanced ternary”:
- Catalog placement: Mathematics & Computation → Number systems → Non-positional/positional representations → Balanced ternary.
- Layers: III Mathematical; V Relational when used in the ternary state model; XII Integrative when implemented in SYNTAX.
- Perspectives: LOGICAL, MATHEMATICAL content is in layer III; NETU perspective labels are limited to the seven names above.
- Relations: MAT to number-base conversion; STR to state encoding; TRN to base conversion; ANA to other three-state models only when explicitly justified.
- Representations: article/card, conversion table, state graph, vector/matrix lab.
- Topology: a transformation pipeline or graph, depending on the specific question.

## 9. Provenance, epistemic status and confidence

Preserve and use epistemic statuses from the Blueprint:
FACT, MATHEMATICAL_DEFINITION, SCIENTIFIC_MODEL, HISTORICAL_DESCRIPTION, TRADITIONAL_CLAIM, HYPOTHESIS, INTERPRETATION, ANALOGY, UNVERIFIED.

Every knowledge item should also store:
- source IDs and exact source location when available;
- origin (user statement, primary source, secondary source, assistant proposal, calculation, external dataset);
- author/creator;
- creation and update timestamps;
- schema version and revision;
- confidence as a separate field from epistemic status;
- validation method and validation results.

Do not turn an assistant suggestion into a user-approved rule without explicit acceptance. Mark reconstructed or assistant-proposed content accordingly.

## 10. Data model additions

Extend the existing Data Model 0.1 with:

Catalog
- id, code, label, description, parent_catalog_id (nullable), sort_order, version

CatalogPlacement
- id, node_id, catalog_id, path_parent_placement_id, placement_role, provenance

TopologyModel
- id, type, label, node_ids, edge_ids, constraints, validation_status, provenance, version

PerspectiveAssignment
- id, node_id or analysis_id, perspective_id, rationale, provenance

SourceFragment
- id, source_id, locator, quotation_or_summary, captured_at, rights_or_access_note

Tag
- id, namespace, value

NodeTag
- node_id, tag_id

A record may have multiple CatalogPlacement rows and multiple layer_ids. Relations are never inferred solely from co-membership in a category.

## 11. Search and indexes

Search must support multiple indexes over the same records:
- exact ID and title;
- full text and aliases;
- language/script/transliteration;
- source and author;
- catalog path;
- layer and NETU perspective;
- relation type and state;
- topology instance;
- epistemic status and provenance;
- mathematical symbols, formulae and values.

Search result should explain why a record matched (title, alias, relation, source, category, etc.). Faceted filtering should be composable.

## 12. Knowledge capture and AI ingestion pipeline

Every new conversation result or external source follows a staged pipeline:
1. CAPTURE — preserve the raw note/source or conversation fragment.
2. PARSE — identify candidate entities, claims, symbols, formulae, references and relations.
3. CLASSIFY — propose catalog placements, layers, corpora and perspectives.
4. LINK — propose relations to existing nodes; do not silently merge.
5. VERIFY — check sources, calculations, definitions and contradictions.
6. REVIEW — user accepts, edits or rejects proposed records/links.
7. PUBLISH — accepted records become part of the active catalogue/graph.
8. VERSION — retain prior content and ChangeEvent.
9. INDEX — update search and generated representations.

AI output is a proposal until reviewed. A single conversation may yield multiple atomic records. Preserve the raw conversation source reference and distinguish user ideas from assistant-generated suggestions and verified external facts.

## 13. Implementation stages

Stage 0 — preserve and inventory:
- keep Blueprint 1.0, NETU Core 0.2, Data Model 0.1 and AI Core 0.1 as versioned source specifications;
- inventory existing catalogue records and conversations;
- no destructive merges.

Stage 1 — catalogue schema and seed:
- add Catalog, CatalogPlacement, TopologyModel and provenance structures;
- seed the ten navigation catalogues above;
- map the existing 12 layers and seven perspectives;
- do not claim the knowledge base is complete.

Stage 2 — graph and multi-view:
- support typed edges and topology instances;
- tree view, graph view, relation matrix and source/provenance view over the same IDs.

Stage 3 — knowledge capture:
- import structured records and conversation extracts;
- candidate links and classification suggestions;
- user review gate.

Stage 4 — AI Core integration:
- allow selected records to be attached to a request;
- AI returns structured candidate records/relations;
- Approval Gate commits accepted changes.

Stage 5 — persistence and sync:
- Room/SQLite migration;
- event log and conflict-safe bidirectional sync;
- full-text and faceted indexes.

## 14. Acceptance criteria

- One KnowledgeNode can appear in more than one catalogue without duplication.
- A graph edge can connect nodes from unrelated catalogues and layers.
- A taxonomy tree can be browsed without confusing it with the relation graph.
- Each topology declares its type, constraints and validation.
- UNKNOWN remains distinct from zero.
- All entries preserve provenance, epistemic status and revision history.
- Imported or AI-proposed links remain pending until reviewed.
- Existing records can be migrated without changing stable IDs.
- The same underlying records can be rendered as tree, graph, matrix, table and timeline.
