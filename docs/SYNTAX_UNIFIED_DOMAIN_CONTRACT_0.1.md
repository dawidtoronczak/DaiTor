# SYNTAX Unified Domain Contract 0.1

Status: implementation baseline; adopted by the client core, server adapter integration is next.

## Canonical entities
All modules address the same workspace-scoped records:
- **Node** — a concept, object, person, place, symbol, astronomical object, mathematical object or project item.
- **Relation** — a directed or undirected typed edge between records.
- **Complex** — a named structure/group of records and relations; membership does not duplicate member data.
- **Source** — bibliographic, dataset, URL or archival provenance record.
- **Rule** — a validation, transformation, inference or workflow rule. Executable expressions are data, never evaluated as arbitrary code.
- **Corpus** — a bounded collection of sources/records with explicit provenance.
- **ChangeEvent** — an immutable proposed or accepted mutation with actor, device, workspace, base revision and payload.

## Shared record envelope
Every domain record carries `schema_version`, `id`, `type`, `workspace_id`, `visibility`, `revision`, timestamps, actor attribution, `title`, `description`, `epistemic_status`, `source_ids` and `tags`. Type-specific fields are additive. IDs are stable across modules and clients.

## Epistemic and visibility policy
- Epistemic status: FACT, HISTORICAL, MATHEMATICAL, TRADITIONAL, HYPOTHESIS, UNVERIFIED.
- Visibility: PRIVATE (default), SHARED, PUBLIC.
- Public data is not made public merely by setting a client field; publication requires server approval and an immutable snapshot.
- A correlation is a Relation with an explicit type and confidence; it is not automatically a verified fact.

## Event and sync semantics
- Events are idempotent by `event_id`; clients persist pending changes in an Outbox.
- Server assigns canonical workspace sequence after authorization and validation.
- Clients apply events idempotently and advance durable cursors only after commit.
- Conflicts preserve both candidate revisions; no implicit last-write-wins.
- Every mutation records actor identity and authorization provenance.

## Integration boundary
Mobile UI modules (MIND, KNOWLEDGE, NETU, COSMOS, WORKBENCH, AI CORE, PROJECTS, HISTORY) must reference these records rather than maintain competing canonical schemas. Existing legacy localStorage records are migrated incrementally and remain exportable during transition.

## Implemented now
The JavaScript domain core provides typed constructors, envelope validation, graph integrity validation and idempotent event application. It is not yet the server's canonical database schema; Python API parity, Room persistence, migration, authorization and realtime transport remain follow-up implementation stages.
