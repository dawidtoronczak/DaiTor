# SYNTAX Iteration Report — square symmetry invariants
Date: 2026-12-15
Base: `main` at `c02710cfe925d2dad417ba5162c9485239f141f5`
Branch: `test/square-symmetry-invariants`
Commit: `31aff5a678a69f9313da377cd7445ae2a8f98512`

## Audit performed
Read the autonomous development loop, README, Blueprint 1.0, Mathematics Architecture 0.1, NETU Core 0.2, Data Model 0.1, Knowledge Architecture 0.1, Corpus Registry 0.2, Mobile QA 0.2 and AI architecture/provider documents. Inspected recent main commits, all open PR metadata (#1, #2, #4, #5, #6, #7, #8, #9), branch heads, recent Actions runs and the discrete-core implementation/tests.

## Factual status
- Android/Kotlin/WebView shell exists; README identifies local WebView storage via localStorage.
- SQLite/Room and bidirectional sync are specified but not implemented according to README/data model.
- NETU defines six ordered axes, ternary relation states and separate UNKNOWN; the 6D→3D implementation remains in PR #2, not main.
- Main's discrete core includes binary gates, ternary selector, square symmetries and 2×2 matrix operations. Balanced ternary integer codec is in PR #8, not main.
- Geometry is partial: square symmetry transforms are implemented; this is not a full polyhedral/3D geometry engine.
- Knowledge registry declares 54 independent corpus containers. Chaldean order, gematria, isopsephy and abjad require source-backed records and remain separate corpora; registry presence is not proof of corpus completeness.
- AI provider registry and endpoint validation exist; production model routing/OAuth is not established by the reviewed README/specifications.
- GitHub Actions provides scheduled and PR validation/build; it does not autonomously design features.

## Current GitHub snapshot
- Main HEAD: `c02710cfe925d2dad417ba5162c9485239f141f5` (2026-12-12).
- Open PRs: #1, #2, #4, #5, #6, #7, #8, #9. Several are overlapping audits or stacked feature branches; avoid duplicating larger work before owner review.
- Latest scheduled main run inspected: `49447022542`, conclusion success.
- PR #9 run `49358002974`, conclusion success.
- PR #8 run `49145091570`, conclusion success; its balanced ternary codec remains on its feature branch and has not been merged into main.
- PR #7 run `49029283603`, conclusion success.
- These results apply to their respective commits/branches, not to an unmerged aggregate on main.

## One bounded improvement
Added geometry invariant tests for the existing eight square symmetries:
- each transform maps the four unit-square corners bijectively onto the same corner set;
- each transform preserves pairwise Euclidean distances;
- tolerance is explicit (`1e-12`).
No production code, data schema, license, package ID, storage, migration or synchronization changed.

## Files
- `scripts/test-discrete-core.mjs` — added invariant tests only.

## Validation
- Local Node execution: not available through the connected GitHub editing interface in this run; not claimed.
- GitHub Actions PR validation and Android debug build: triggered by opening the PR; result must be read from the linked workflow run after GitHub completes it.
- APK: no artifact is claimed until that run completes successfully.
- Physical Android device test: not performed.

## Risk and limitations
The tests cover the square's D4 transformations, not arbitrary affine transforms, 3D polyhedra, NETU 6D or physical geometry. Floating-point distance checks use a fixed small tolerance. No traditional or symbolic correspondence is inferred from these geometric invariants.

## Next priority
Owner review and consolidation of the open PR stack. After the backup-first plan (#5) and data-contract decisions are accepted, implement a non-destructive export/restore round-trip before Room/SQLite. Do not start bidirectional sync or destructive migration first.
