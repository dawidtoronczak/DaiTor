# SYNTAX System & Interface Architecture 0.1
Status: pre-production architecture proposal
Date: 2026-12-11
Scope: SYNTAX Mobile / SYNTAX Kernel

## 1. Product definition
SYNTAX is a personal, offline-first development environment for moving an idea through capture, organization, formalization, modelling, execution, validation and project delivery. It is an application running on Android, not a replacement for Android or Linux. The Android/Kotlin shell is the host platform; SYNTAX provides its own workspace, domain services and data model.

## 2. Coherent system layers
The layers below are architectural responsibilities. They are not necessarily separate screens or deployable processes.

1. Platform & Runtime: Android/Kotlin host, WebView presentation during the hybrid phase, asset loading, lifecycle, permissions, local resources and app updates.
2. Experience & Navigation: global shell, navigation, workspace switcher, home/dashboard, command/search entry, contextual inspector, notifications and consistent visual language.
3. Interaction & Workflow: forms, editors, tables, graphs, matrix views, task flows, approvals, undo/redo, validation feedback and accessible controls.
4. Identity, Context & Privacy: local profile, active workspace, session state, user consent, data classification, permissions and privacy boundaries. Cloud identity is optional and must not be required for offline operation.
5. Input & Ingestion: capture text, files, symbols, structured data and external references; parsing, normalization, tokenization, import preview and explicit user approval.
6. Knowledge & Organization: stable knowledge objects, catalog placements, 12 cross-cutting layers, 7 NETU perspectives, typed relations, corpora, topologies, source records and search/indexes.
7. Representation & Language: Unicode scalar values, grapheme clusters, glyph forms, scripts, languages, transliteration, phonetics, symbol IDs, encoding profiles and source-grounded numeric mappings (isopsephy, gematria, abjad, etc.) as distinct versioned layers.
8. Logic & Mathematics: typed values, number systems, balanced ternary, Boolean gates, arithmetic, algebra, vectors, matrices, tensors, geometry, probability and validated operators.
9. Model & Topology: graph and hypergraph structures, hierarchical organization, spatial/geometric models, symmetry groups, transformations, projections and model-specific constraints.
10. Orchestration & Execution (SIF): typed operation graph, dependencies, state machine, operator dispatch, function composition, execution plan, error handling and result envelopes.
11. Persistence, Versioning & Recovery: durable local database, schema migrations, immutable change events, snapshots, version history, backup, restore, conflict detection and safe rollback.
12. Validation, Provenance & Quality: schema validation, unit/property tests, model checks, source provenance, epistemic status, assumptions, reproducibility and approval gates.
13. Integration & Synchronization: import/export adapters, optional AI provider adapters, external APIs, conflict-aware two-way sync and offline queue. External integrations must not become a hidden dependency for core functions.
14. Security, Operations & Lifecycle: secure storage, least privilege, secret handling, audit events, crash/error diagnostics, performance monitoring, release signing, staged rollout and update policy.

## 3. User-facing information architecture
The interface should expose a small number of stable workspaces, not every internal engine as a top-level tab:

- HOME: recent work, quick capture, active projects, system health and continue-working actions.
- MIND: ideas, questions, observations and hypotheses.
- KNOWLEDGE: catalogs, corpora, sources, symbols, concepts and relations.
- WORKBENCH: universal execution surface for logic, mathematics, representations, transformations and experiments.
- MODELS: graphs, matrices, geometries, topologies, simulations and comparisons.
- PROJECTS: goals, plans, tasks, dependencies, milestones, generated artifacts and delivery.
- HISTORY: versions, events, provenance, decisions, validation results and recovery.
- SETTINGS: profile, privacy, storage, backup, synchronization, integrations and appearance.

A contextual inspector should show details of the selected object without forcing navigation away from the current task. A global search/command entry should accept natural text but clearly distinguish search, capture and executable commands. Unknown input must remain a draft/query, not be executed.

## 4. Standard object and operation experience
Every selected object should expose:
- identity and type;
- title/label and description;
- parent/catalog placements and layers;
- relations and topology membership;
- source/provenance;
- epistemic status and confidence only where defined;
- version and change history;
- available actions, permissions and validation state.

Every executable operation should expose:
- intent and operation ID;
- typed inputs and units/domains;
- selected rule/operator and version;
- assumptions and preconditions;
- expected output type;
- execution status and errors;
- result and provenance;
- validation tests and reproducibility details.

## 5. Global workflow
CAPTURE → CLASSIFY → LINK → FORMALIZE → MODEL → PLAN → EXECUTE → VALIDATE → REVIEW → MANIFEST → VERSION.

Not every object must pass through every stage. A transition is allowed only when its required inputs and checks exist. UNKNOWN and AMBIGUOUS are explicit outcomes. AI-generated interpretations remain proposals until approved. No destructive operation should occur without preview, backup/undo strategy and user confirmation.

## 6. Pre-production gates
P0 — Product contract: define target user, core workflows, offline guarantees, non-goals, privacy and acceptance criteria.
P1 — Domain/data contract: stable IDs, schemas, relation vocabulary, provenance, epistemic statuses, versioning and migration policy.
P2 — Navigation and interaction contract: screen map, workspace model, global actions, empty/loading/error/unknown states, responsive/mobile layout and accessibility.
P3 — Core service contracts: input, semantic, representation, math, model, operator, SIF orchestration and validation APIs.
P4 — Persistence and recovery: SQLite/Room design, migrations, backup/restore, event log, integrity checks and no-loss migration from current localStorage data.
P5 — Security and permissions: threat model, local data protection, secret handling, WebView bridge restrictions, network policy and consent.
P6 — Quality strategy: unit, integration, property, UI, migration, offline, performance and device tests; CI must build the same artifact that is released.
P7 — Release operations: signing, versioning, changelog, update/rollback, artifact verification and recovery instructions.

Production must not begin until P0–P7 have documented acceptance criteria and all critical gates pass. A prototype may continue during this process but must be labelled as such.

## 7. Current implementation baseline
As of 0.1:
- Android host is a Kotlin Activity containing a WebView.
- UI is a single HTML document with tabs and localStorage persistence.
- SIF, semantic, representation, translation, operator, organization and discrete modules are separate JavaScript engines; selected modules are now being connected through the pipeline and Function Lab.
- Room/SQLite persistence, durable event history, conflict-aware sync, production signing, robust update/rollback, and a complete security model are not implemented.
- Current UI navigation is tab-based and should be reorganized into stable workspaces as the architecture matures.

## 8. Recommended implementation sequence
1. Freeze P0–P3 as a concise, versioned product and interaction contract.
2. Build the global application shell and stable workspace navigation.
3. Implement a shared object inspector and universal workbench result/trace panel.
4. Connect existing engines through typed service contracts and SIF execution records.
5. Implement Room/SQLite and a tested migration path from localStorage/export files.
6. Add history, provenance, validation status and recovery UI.
7. Add optional integrations and conflict-aware synchronization.
8. Complete security, accessibility, device QA, release signing and update lifecycle.

## 9. Design invariants
- One canonical object ID; multiple catalog placements, no duplicate records for navigation.
- UI views never become the source of truth; domain services and durable storage own state.
- Unknown is not zero; analogy is not causation; catalog membership is not equivalence.
- No silent overwrites, hidden operations, guessed mappings or unreviewed AI writes.
- Offline core workflows remain usable.
- Every transformation is typed, versioned, traceable and testable.
- The user can inspect, undo, export and recover their work.
