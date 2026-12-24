# SYNTAX Unified Workspace 0.3 — Iteration 1

Status: implementation preview on an isolated feature branch. This is not a merged release.

## Purpose
Introduce a single-window entry surface while preserving all existing workspaces and engines. The legacy interface is moved into a collapsible section, not deleted. The first COSMOS canvas is deliberately a renderer shell, not a scientifically valid planetarium.

## Current implementation scope
- One primary workspace surface in the Android WebView asset.
- A COSMOS canvas with a deterministic decorative star field and coordinate-grid scaffold.
- Explicit disclosure that stars are decorative and no astronomical catalog or ephemeris is connected.
- Layer visibility state for astronomy, correlations and symbolic overlays.
- Local graph primitives: nodes, typed relations and complexes.
- Validation that relations reference existing nodes and complexes reference existing nodes, relations and subcomplexes.
- A small command interpreter for opening COSMOS, setting projection opacity, toggling layers and adding nodes.
- Existing app workspaces remain accessible in a collapsible legacy area.
- Separate localStorage namespace syntax.unified.workspace.0.1; no migration or overwrite of existing records.

## Explicit non-goals
- No claim of real-time Stellarium integration.
- No real star catalog, planet positions, coordinate transforms or ephemerides yet.
- No Room/SQLite migration, cloud sync, AI provider activation, location permission or network requests.
- No automatic semantic or historical equivalence between corpora.
- No merge of existing open PRs.

## Architecture contracts
WorkspaceState owns observation context, camera, layer visibility, nodes, relations, complexes and a local change history. COSMOS VIEW consumes state but does not own scientific truth. Later COSMOS DATA and COSMOS MATH modules must provide catalog identifiers, coordinate frames, epochs, units, provenance and ephemeris source/version.

Every astronomical position must eventually carry object ID and catalog/source ID; coordinate frame and equinox/epoch where applicable; timestamp and time scale; units and uncertainty/precision; computation method, source and version.

## Safety and integration gates
1. Keep this branch isolated from main.
2. Run Node tests and Android debug build in GitHub Actions.
3. Review the diff and workflow result.
4. Manually install and inspect the APK on an Android device before treating the UI as accepted.
5. Only after owner review should this PR be merged. Do not merge automatically.
