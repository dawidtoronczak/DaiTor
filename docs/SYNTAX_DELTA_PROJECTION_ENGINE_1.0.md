# SYNTAX Δ Projection Engine 1.0
Status: first implementation / experimental.
Configuration: Tree of Life base · Stellarium overlay · Keter reference · vector Δ · opacity 53%.

## Purpose
A deterministic vector-comparison engine for overlaying a symbolic Tree-of-Life layer and an astronomical layer imported from Stellarium. The engine does not infer astronomical coordinates from Keter. It requires the user to provide a Stellarium vector and an explicitly mapped Keter anchor in a declared common frame.

## Data model
- 10 sephirot are graph nodes with stable IDs, symbolic positions, and direction vectors in the versioned abstract layout `SYNTAX_TREE_LAYOUT_1`.
- 14 directed path edges define the initial topology.
- Tree positions are normalized, dimensionless symbolic coordinates; they are not physical measurements or a claim that the historical traditions prescribe this exact Cartesian embedding.
- Stellarium values must include a coordinate-frame label and consistent units. The first UI accepts a three-component vector only; it does not yet parse Share payloads into RA/Dec or Alt/Az.

## Calculation
`mappedKeter = M × keterAnchor + t`
`delta = stellariumVector - mappedKeter`
`deltaNorm = sqrt(dx² + dy² + dz²)`
`direction = delta / deltaNorm` (zero vector remains [0,0,0]).

The initial transform defaults to identity with zero translation, but the result is explicitly marked `UNVERIFIED_FRAME_ALIGNMENT` until the user confirms that both vectors have the same frame and units. Confirmation is a user assertion, not an astronomical validation.

## UI defaults
- Base: TREE_OF_LIFE
- Overlay: STELLARIUM
- Reference node: KETER
- Analysis: VECTOR
- Overlay opacity: 53%
- Empty coordinate fields; no fabricated astronomical observation.

## Contracts
`SYNTAX-DELTA-PROJECTION/1.0` result includes layer identities, opacity, Keter node metadata, raw vectors, transformed Keter anchor, Δ, norm, normalized direction, calibration status, and provenance.

## Safety and epistemic boundaries
- Keter is a symbolic/traditional node, not an astronomical object.
- The normalized Tree-of-Life embedding is an explicit SYNTAX modelling convention.
- No coordinates, observer location, time, or celestial object are inferred.
- Algebraic subtraction across different frames is not physically meaningful until frame and unit alignment is established.
- The module is local and does not send data to AI or Stellarium.
- This iteration does not change existing storage contracts, package ID, license, synchronization, or migrations.

## Acceptance checks
Run `node scripts/test-delta-projection-engine.mjs` and `node scripts/check-webview.mjs`, then build `:app:assembleDebug` in CI. Manual Stellarium-device validation remains outstanding.
