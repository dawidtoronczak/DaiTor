# SYNTAX Sync Protocol 0.1

Status: protocol proposal for implementation in SYNTAX 0.4.
Transport: HTTPS for durable operations; authenticated WebSocket for realtime delivery.

## 1. Event envelope

Every durable mutation is represented by a versioned event. The event is immutable after creation.

```json
{
  "schema_version": "syntax.event/0.1",
  "event_id": "uuid",
  "workspace_id": "uuid",
  "resource_type": "Node",
  "resource_id": "stable-id",
  "operation": "CREATE",
  "actor_id": "user-id",
  "device_id": "device-id",
  "client_sequence": 42,
  "base_revision": 3,
  "created_at": "2026-12-24T12:00:00Z",
  "payload": {},
  "provenance": {
    "source_ids": [],
    "rule_id": null,
    "reason": "user_edit"
  }
}
```

Required fields: schema_version, event_id, workspace_id, resource_type, resource_id, operation, actor_id, device_id, client_sequence, base_revision, created_at and payload. The server adds server_sequence, accepted_at and validation outcome.

## 2. Operations

Initial operation set:
- CREATE
- UPDATE
- TOMBSTONE
- RESTORE (requires explicit authorization and prior tombstone reference)
- RESOLVE_CONFLICT
- PERMISSION_CHANGED (server administrative event)

A physical delete is not used for synchronized knowledge records. Tombstones preserve deletion intent across offline devices.

## 3. Delivery and idempotency

- event_id is globally unique and is the idempotency key.
- Re-sending the same event_id returns the original outcome.
- The client retains an event in Outbox until a durable server acknowledgement is received.
- The server assigns server_sequence within a workspace.
- Clients apply events in server_sequence order; gaps trigger replay.
- A client acknowledges its cursor only after its local transaction commits.
- Replayed events already applied are ignored using Inbox uniqueness constraints.

## 4. Conflict policy

- An update is accepted directly only when base_revision matches the current resource revision, unless the resource type has a documented merge function.
- Concurrent updates to the same semantic content create a conflict record containing both candidate payloads and their provenance.
- No unconditional last-write-wins for Nodes, Relations, Complexes, Sources, Rules or computed scientific results.
- Safe field-level merges may be added only with deterministic tests and explicit field policy.
- Conflict resolution creates a new event referencing all candidate revisions; it never erases the losing candidate.
- Deletes concurrent with edits are conflicts, not silent resurrection or silent data loss.

## 5. WebSocket message types

Client to server:
- HELLO: workspace_id, last_server_sequence, client_schema_versions.
- EVENT: event envelope.
- ACK_CURSOR: last durably applied server_sequence.
- PRESENCE: ephemeral session/cursor state.
- PING.

Server to client:
- WELCOME: connection_id, current_server_sequence, supported_schema_versions.
- EVENT_ACCEPTED: event_id, server_sequence, resource_revision.
- EVENT_REJECTED: event_id, stable error code and safe explanation.
- EVENT_CONFLICT: event_id, conflict_id, candidate revisions.
- EVENT: canonical event envelope plus server_sequence.
- RESYNC_REQUIRED: reason and snapshot cursor.
- PERMISSION_REVOKED: affected scope.
- PONG.

Presence messages are ephemeral, rate-limited and excluded from the durable event log.

## 6. Offline queue and retry

- Outbox survives process death and device restart.
- Retry uses exponential backoff with jitter and a maximum delay.
- Authentication failure pauses delivery until session refresh; revoked access does not retry indefinitely.
- Network availability is not proof that the server is reachable.
- Large attachments use a separate resumable upload protocol; event payloads contain references and checksums, not binary blobs.

## 7. Snapshot and compaction

A snapshot is tied to workspace_id, schema_version and server_sequence. A client may bootstrap from a snapshot and then replay events after that sequence. Snapshot generation must preserve tombstones needed by supported offline clients and must not bypass access checks.

## 8. Minimum tests

1. Duplicate event submission returns one durable mutation.
2. Client crash after server acceptance but before local acknowledgement safely replays.
3. Client crash before event commit leaves no half-written domain record.
4. Reconnect after missed events replays every sequence after cursor.
5. Sequence gap triggers replay or snapshot bootstrap.
6. Concurrent updates preserve both candidates.
7. Delete/edit race creates a conflict.
8. Permission revocation blocks subsequent reads, writes and subscriptions.
9. Old schema client receives a supported migration/rejection response.
10. Presence expiry does not affect durable knowledge records.
