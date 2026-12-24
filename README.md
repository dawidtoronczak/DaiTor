# SYNTAX

SYNTAX is a modular research and development environment with an Android client, a unified knowledge model and a planned online workspace.

## Current branch

Implementation preview: `feat/syntax-unified-workspace-cosmos-0.3`
Pull request: [#14](https://github.com/dawidtoronczak/DaiTor/pull/14)

This branch is not merged into `main`. Do not treat it as a stable release.

## Current implementation

- Kotlin Android Activity hosting the local SYNTAX WebView interface.
- Unified Workspace 0.3 entry surface with legacy modules preserved.
- Prototype knowledge graph primitives: Node, Relation and Complex.
- COSMOS visual scaffold with explicit demo-only astronomical rendering.
- Local prototype persistence based on WebView localStorage.
- Android system share flow for handing the current SYNTAX context to another app.
- Restricted external HTTPS navigation for approved hosts.
- GitHub Actions checks and debug APK artifact generation.

## Important implementation limits

The following are not yet implemented or deployed:
- Room/SQLite durable application database and migration from localStorage.
- Cloud API, account identity, server-side authorization and workspace membership.
- Realtime WebSocket synchronization, durable event log, Outbox/Inbox and conflict UI.
- SYNTAX Online/PWA deployment and public hosting.
- Controlled publication service for Shared/Public knowledge snapshots.
- Release signing and production OTA update endpoint.
- Real astronomical catalogs, coordinate transformations and ephemerides.
- Direct live integration with Stellarium Mobile or ChatGPT API.

## SYNTAX 0.4 architecture decisions

- **Access:** HYBRID — PRIVATE by default, selectively SHARED, explicitly PUBLIC.
- **Synchronization:** REALTIME — durable event protocol with offline-first clients and cursor-based replay.
- **Publishing:** CONTROLLED — automated checks and staging, explicit approval before Stable or Public publication.

Architecture documents:
- [Unified Online Infrastructure 0.4](docs/SYNTAX_UNIFIED_ONLINE_INFRASTRUCTURE_0.4.md)
- [Realtime Sync Protocol 0.1](docs/SYNTAX_SYNC_PROTOCOL_0.1.md)
- [Controlled Publishing Model 0.1](docs/SYNTAX_PUBLISHING_MODEL_0.1.md)
- [Unified Workspace 0.3](docs/SYNTAX_UNIFIED_WORKSPACE_0.3.md)
- [Continuous Android Delivery 0.1](docs/SYNTAX_CONTINUOUS_ANDROID_DELIVERY_0.1.md)
- [Implementation roadmap and sync](docs/SYNTAX_0.3_IMPLEMENTATION_ROADMAP_AND_SYNC.md)

## Build requirements

- JDK 17
- Gradle 8.9
- Android SDK 35
- Android Gradle Plugin 8.7.3
- Kotlin 2.0.21

Build debug APK:

```bash
gradle --no-daemon :app:assembleDebug
```

Output: `app/build/outputs/apk/debug/app-debug.apk`

The debug application ID is `org.daitor.syntax.debug`; the release application ID is `org.daitor.syntax`. Debug builds are not production OTA updates.

## Delivery policy

- Preview builds may be generated automatically by CI.
- Stable releases require explicit approval and a verified signing identity.
- No signing keys or provider secrets belong in the repository or client bundles.
- Managed-device installation must use supported Android Enterprise / DevicePolicyManager flows; no platform security bypass.
- PRs are reviewed and merged manually. No automatic merge to `main`.
