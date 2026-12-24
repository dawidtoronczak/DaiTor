# SYNTAX 0.4 — Unified Online Infrastructure

Status: accepted architecture baseline; implementation not yet deployed.
Target branch: `feat/syntax-unified-workspace-cosmos-0.3`.
Product decisions: HYBRID access, REALTIME synchronization, CONTROLLED publishing.

## 1. Product contract

SYNTAX is one system with multiple clients, not separate products with divergent data models.

- **SYNTAX Core** defines stable domain contracts, validation rules, identifiers, provenance and versioning.
- **SYNTAX Mobile** is the Android client. It remains useful offline and owns a durable local working copy.
- **SYNTAX Online** is a browser client/PWA using the same domain contracts and server APIs.
- **SYNTAX Cloud** provides identity, authorization, synchronization, event history, backups and publication delivery.
- **SYNTAX Development** is the GitHub/CI/CD pipeline for source code, tests and application builds.

The same Node, Relation, Complex, Source, Rule and ChangeEvent concepts must be used across clients and services. Client-specific UI state must not become canonical knowledge data.

## 2. Access model — HYBRID

Three publication scopes are supported:

| Scope | Visibility | Default |
|---|---|---|
| PRIVATE | Owner and explicitly authorized devices/users | Yes |
| SHARED | Named users or groups with project/complex permissions | No |
| PUBLIC | Read-only published snapshot, explicitly approved | No |

Access is deny-by-default. A public publication is a separate immutable snapshot/revision, not a live window into the private workspace. Sharing one Complex must not implicitly expose unrelated nodes, sources, attachments or private metadata.

Authorization is evaluated server-side for every API operation and subscription. UI hiding is not authorization. Membership, role and scope changes are audited and take effect on reconnect and active sessions.

Suggested roles: OWNER, ADMIN, EDITOR, CONTRIBUTOR, VIEWER, PUBLISHER. Roles are scoped to a workspace/project and may be narrowed by resource policy.

## 3. Realtime model

- HTTPS API for authentication hand-off, initial snapshots, queries, uploads and administrative operations.
- Authenticated WebSocket channel for realtime ChangeEvent delivery and presence.
- Reconnect uses a durable cursor/sequence, not a timestamp-only guess.
- Client acknowledges an event only after durable local application.
- Server replays missed events after reconnect; duplicate delivery is expected and must be harmless.
- Presence/cursors are ephemeral and must never be confused with durable knowledge changes.
- If realtime transport is unavailable, the client falls back to queued offline work and retry with exponential backoff and jitter.

Realtime means low-latency propagation when connected; it does not promise zero delay, uninterrupted connectivity or simultaneous conflict-free editing.

## 4. Canonical data flow

1. A client validates a proposed change locally.
2. The client commits the domain mutation and an Outbox ChangeEvent in one local database transaction.
3. Sync sends the event with event_id, actor, device_id, workspace_id, base_revision and schema_version.
4. The server authenticates and authorizes the actor and validates the event.
5. The server deduplicates event_id, records the event and assigns a monotonically increasing workspace sequence.
6. The server acknowledges the accepted/rejected/conflicted outcome.
7. Connected clients receive the canonical event and apply it idempotently.
8. Conflicts preserve both candidate versions until an explicit resolution event is recorded.

The server is authoritative for shared workspace ordering and access policy. A mobile client remains authoritative for its un-synced local work.

## 5. Client and service boundaries

### Mobile
- Room/SQLite local persistence is the target durable store.
- WorkManager schedules retryable background sync.
- Network callbacks are hints, not the source of truth.
- WebSocket is active while the app/session policy allows; background delivery must not depend on a permanently running socket.
- The existing WebView bridge remains narrow and allowlisted.

### Online
- PWA shell and browser client.
- Shared TypeScript/JSON domain contracts.
- IndexedDB may cache UI/query state, but server authorization remains authoritative.
- Offline edits must use the same event contract and conflict rules as Mobile.

### Cloud
- Identity/session service.
- Workspace and resource authorization.
- Versioned API and realtime gateway.
- Durable event log, snapshot store and backup/restore.
- Publication service for approved immutable snapshots.
- Observability and audit trail.

No cloud provider or domain name is selected by this specification.

## 6. Security baseline

- TLS for all network traffic; no cleartext fallback.
- Short-lived access tokens, revocation and refresh-token protection.
- No provider secrets, signing keys or privileged service credentials in APK, Web bundle or repository.
- Server-side authorization on every read, write, export and subscription.
- Least privilege and separate service identities.
- Rate limits, payload size limits, schema validation and audit events.
- Private data is not included in public snapshots unless explicitly selected and approved.
- Backups are encrypted at rest; restore is tested.
- Device Owner is optional device-management deployment, not a prerequisite for online identity or sync.
- No bypass of Android platform security. Managed-device installation uses supported Android Enterprise/DevicePolicyManager mechanisms and explicit provisioning.

## 7. Publishing — CONTROLLED

Build and publication are separate state machines.

- CI may build, test and stage a Preview candidate automatically.
- Stable/public publication requires an authenticated PUBLISHER/OWNER approval.
- Approval is bound to an exact commit, artifact digest, manifest and target channel.
- Any change to the artifact after approval invalidates the approval.
- Public snapshots are read-only and versioned; updates create a new publication revision.
- Rollback changes the active publication pointer to a previously approved revision and does not erase audit history.

## 8. Suggested service interfaces

Initial API shape (names are illustrative; no endpoint is implemented by this document):

- `POST /v1/sessions/refresh`
- `GET /v1/workspaces/{workspaceId}/snapshot`
- `POST /v1/workspaces/{workspaceId}/events`
- `GET /v1/workspaces/{workspaceId}/events?after={cursor}`
- `GET /v1/workspaces/{workspaceId}/permissions`
- `POST /v1/publications` (create candidate)
- `POST /v1/publications/{id}/approve`
- `GET /v1/publications/{slug}/manifest`
- `GET /v1/health`

WebSocket message envelope is specified in `SYNTAX_SYNC_PROTOCOL_0.1.md`.

## 9. Delivery sequence

### 0.4-A — contracts and local durability
- Freeze shared IDs, revisions, ChangeEvent envelope and schema version.
- Add contract fixtures and cross-client validation tests.
- Introduce Room entities/DAOs and transactional Outbox/Inbox without deleting current localStorage data.
- Add explicit export/import migration and backup tests.

### 0.4-B — cloud foundation
- Select hosting and identity provider after threat model and cost review.
- Implement API, authorization, event log, snapshot and audit storage.
- Deploy development environment only; no public production endpoint yet.

### 0.4-C — realtime
- Implement WebSocket auth, cursor replay, idempotency, acknowledgements and reconnect.
- Add two-client integration tests and offline/online transition tests.

### 0.4-D — Online client
- Build responsive PWA against the same contracts.
- Implement PRIVATE and SHARED access first.
- Add public read-only rendering only after publication review gates work.

### 0.4-E — controlled publication and Android delivery
- Candidate → automated checks → human approval → immutable publication.
- Connect Update Center to signed release manifests.
- Keep Preview separate from Stable and preserve rollback artifacts.

## 10. Acceptance gates

- Mobile and Web pass the same contract test fixtures.
- Duplicate event delivery does not duplicate records.
- Reconnect replays missed events from a durable cursor.
- Unauthorized users cannot read data by guessing IDs or subscription topics.
- Private records are absent from public snapshots.
- Conflict tests preserve both versions and record resolution provenance.
- Backup restore and schema migration pass on a disposable test dataset.
- Publication cannot become public without an approval bound to the exact digest.
- No claim of live cloud availability until a deployed service and end-to-end test exist.

## 11. Current implementation truth

At the baseline branch inspected for this specification:
- Android uses a WebView shell and localStorage-based prototype data.
- No Room/SQLite persistence, cloud API, identity service, WebSocket sync or PWA deployment is implemented.
- The existing GitHub Actions workflow builds a debug APK; it is not a cloud deployment pipeline.
- COSMOS rendering is still a declared demo scaffold, not a live astronomical data service.

This document defines the next architecture; it does not claim those components are already running.
