# SYNTAX · Periodic Structure Atlas (PSA)

## Status
PSA foundation, schema v2. The database seed contains all 118 currently recognized elements; isotope coverage and the UI are still incomplete.

## Architecture
- Android persistence: Room / SQLite, database file `syntax_psa.db`.
- Package: `org.daitor.syntax.psa`.
- `data`: Room entities, DAO, database singleton, curated GAA seed.
- `domain`: pure nuclear-transition balance rules.
- Evidence grades: `measured`, `established`, `predicted`, `analogy`, `hypothesis`.

## Data model
- `elements`: 118 records with atomic number, Polish name, group, period, block, category, electron configuration, configuration evidence grade and source URI.
- `isotopes`: Z, A, N, stability and optional half-life.
- `materials`: formula, material class, structural descriptor and hazard note.
- `relations`: directed graph edges with relation type and evidence grade.

Relations are typed; a doping edge is not a nuclear transmutation, and a structural description is not a chemical reaction.

## Periodic table seed
- 118 elements, Z=1–118, unique symbols and atomic numbers.
- Electron configurations are stored in noble-gas shorthand; superheavy configurations marked as theoretical/predicted by the source retain `predicted` evidence.
- Group and period fields follow the source's conventional 18-column arrangement. Lanthanoids and actinoids use group 3 as a practical indexing convention; group-3 placement remains a known representational issue in periodic-table design.
- Base dataset: [Bowserinator/Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON). The recognized element set and conventional group numbering are cross-checked against [IUPAC's periodic table](https://iupac.org/what-we-do/periodic-table/).
- Unit tests check count, unique Z/symbols, complete range 1–118, Ge/As coordinates and predicted Fl configuration.

## Initial GAA dataset
- Ge: Z=32, group 14, period 4.
- As: Z=33, group 15, period 4.
- As2O3: arsenic(III) oxide (common Polish name: arszenik), marked high toxicity.
- As4O6: molecular unit associated with arsenolite; stored as a separate structural node.
- Ge–As donor-doping relation is marked established.
- The broad Ge–As binary-material research axis is marked analogy pending phase-specific source records.

The dataset deliberately does not claim that arsenic trioxide is an intermediate in a Ge-to-As transformation. Chemical doping changes carrier concentration; it does not change atomic number.

## Nuclear balance rules
- alpha: Z-2, A-4.
- beta minus: Z+1, A unchanged.
- beta plus / electron capture: Z-1, A unchanged.
- gamma: nuclide identity unchanged.

The domain validator is covered by unit tests for representative transitions. This is a bookkeeping validator, not a nuclear-decay predictor.

## Build
```bash
gradle --no-daemon :app:testDebugUnitTest :app:assembleDebug
```

## Next implementation milestones
1. Add source-versioned isotope records and evaluated decay branches.
2. Add isotope catalog and evaluated decay branches with provenance.
3. Add source citations, data-version metadata and import validation.
4. Add material phase records and typed graph queries.
5. Expose PSA views in the WebView/native UI.
6. Add migration tests and run CI on supported Android toolchains.

## Safety
Arsenic compounds are highly toxic. PSA stores hazard metadata for research and identification only; it does not provide preparation, handling or experimental instructions.
