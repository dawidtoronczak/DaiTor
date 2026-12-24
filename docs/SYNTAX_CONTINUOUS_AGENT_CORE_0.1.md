# SYNTAX Continuous Agent Core 0.1

Status: architecture + local Android/WebView task-registry prototype. No hosted Agent Runtime is deployed.

## Purpose

Provide one durable orchestration model for dynamically created task agents and subagents, with owner-controlled continuous authorization and observable process history. Every task is a first-class SYNTAX record and may be linked to Nodes, Relations, Complexes, Sources and other Tasks.

## Principals and authorization

- OWNER grants and revokes scopes.
- CHATGPT_AGENT is a separate delegated principal; it is not the owner and cannot grant itself capabilities.
- GITHUB_INTEGRATION is a separate repository-scoped principal.
- Runtime service identity is distinct from all three.
- Authorization grants are durable, versioned, scoped and revocable. Revocation must block new work and active sessions server-side.
- A task agent receives only the minimum task-specific capabilities. Child agents cannot inherit broader scopes than their parent delegation.
- Continuous consent authorizes only named scopes; it is not blanket consent for arbitrary actions.

Initial scopes:
- task.orchestration
- task.read
- task.report
- task.execute (not enabled in the local prototype)
- repository.read / repository.propose_changes (future, separately granted)
- publication.approve (OWNER only; never delegated to ordinary task agents)

## Core records

- AgentIdentity: stable principal identity.
- AgentInstance: one task-scoped execution instance.
- AgentCapability: narrowly scoped capability.
- AuthorizationGrant: owner-issued scope grant with version and revocation.
- Process: parent execution envelope spanning related tasks.
- Task: durable work item with status, priority, dependencies and result.
- TaskDependency: explicit dependency edge.
- AgentMessage: typed communication between agents.
- WorkEvent: append-only audit/progress event.
- ProgressSnapshot: derived view, not authoritative history.
- ExecutionCheckpoint: safe resume point.
- AgentResult: output, provenance, validation and artifacts.

All records have stable IDs and may participate in multiple Complexes. Task parent/child hierarchy is a relation, not an exclusive ownership restriction.

## Lifecycle

Task states:
- QUEUED
- WAITING_RUNTIME
- RUNNING
- BLOCKED
- COMPLETED
- FAILED
- CANCELLED

Every state transition is validated and appended as a WorkEvent. A retry creates a new attempt record or attempt number; it does not erase prior failures. Progress is evidence-backed and updated from worker events, not simulated animation.

## Dynamic agent spawning

1. Master Agent decomposes a task into bounded subtasks.
2. Runtime validates owner grant, parent delegation, resource scopes, budget and concurrency limits.
3. Runtime creates AgentInstance records only for tasks requiring specialization.
4. Each child receives task context, allowed tools, output schema, deadline and resource budget.
5. Child results are persisted with provenance and validation state.
6. Master Agent evaluates results, creates follow-up tasks where authorized, and produces a consolidated result.

Subagents are ephemeral by default. Identity and task history persist; execution processes may stop and resume from checkpoints.

## Runtime architecture

- API: authenticated task, agent, authorization and checkpoint operations.
- Scheduler: concurrency, priority, dependency and retry policy.
- Worker pool: isolated task execution; no ambient credentials.
- Event store: durable append-only WorkEvent stream.
- Queue: at-least-once delivery with idempotent handlers.
- Realtime gateway: authenticated WebSocket subscriptions with cursor replay.
- Observability: process tree, agent status, timestamps, logs, metrics and redacted traces.
- Persistence: transactional relational store for grants/tasks/agents and event log; object storage for larger artifacts.

WebSocket is not the source of truth. The durable event store and cursor replay recover missed updates. A phone background process is not the authoritative always-on worker; continuous execution belongs to the hosted Runtime. Android WorkManager may sync and notify but cannot promise an uninterrupted process.

## Live Active Work UI

The Android/WebView tab should show:
- process overview and truthful aggregate progress;
- parent/child task tree and agent instances;
- queue, dependencies, blockers and retries;
- task detail with inputs, output, validation and artifacts;
- append-only event timeline with actor and timestamp;
- authorization scopes and revocation state;
- Runtime connectivity and last successful heartbeat;
- pause/cancel/retry controls where authorized.

No fake progress. When disconnected, show last persisted state and a clear stale/offline indicator.

## Safety and operations

- Explicit allowlists for tools and resource paths.
- Per-task time, token, compute and concurrency budgets.
- No arbitrary shell/network access by default.
- Secrets are injected just-in-time by the Runtime, never placed in prompts, logs, APK or repository.
- Untrusted task inputs and tool outputs cannot modify agent policy.
- Destructive operations, permission changes, external publication and merge to main require OWNER approval.
- Kill switch: revoke grant, stop scheduling, cancel active workers, invalidate sessions and retain audit history.
- Checkpoint and recovery must be tested with worker termination and Runtime restart.

## Implemented in this iteration

- Local schema and validation for authorization grants, tasks, agent instances and WorkEvents.
- Owner UI controls to grant/revoke a scoped local task-orchestration consent.
- Task creation dynamically creates a planned task-scoped agent instance.
- Local task/event registry persisted in WebView localStorage.
- Live Active Work panel shows tasks, planned agents and event history.
- Node contract test covers grant, task creation, lifecycle and revocation.

## Explicitly not implemented yet

- Hosted continuous Agent Runtime, worker pool or scheduler.
- ChatGPT model session integration or autonomous model calls.
- Cloud identity, server-side authorization and durable remote event store.
- Realtime WebSocket and cross-device live updates.
- Actual background execution by task agents.
- Android Room persistence for this registry.
- GitHub webhook gateway and autonomous CI remediation.

The UI must label these capabilities as unavailable until end-to-end integration tests pass.
