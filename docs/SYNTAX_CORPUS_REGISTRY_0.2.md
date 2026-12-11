# SYNTAX Corpus Registry 0.2

Status: expandable inventory / container registry  
Date: 2026-12-11

## Decision

The corpus inventory is intentionally much broader than the ten navigation catalogues. A catalogue is a way to browse; a corpus is an independently identified body of sources, tradition, formal data, language, or research domain. They are not interchangeable.

**Relative weights, ranking, priority, and corpus hierarchy are deferred.** The registry stores no weight values. All entries begin as `container_only`: they establish a place to collect material, not a claim that the corpus is complete or validated.

## Registry rules

- Every corpus has a stable ID and can be linked to other corpora without being merged.
- Multiple corpora can be placed in multiple navigation catalogues.
- Cross-corpus relations are separate records and must include type, rationale, provenance, and epistemic status.
- Similarity does not establish common origin, causation, equivalence, or a historical connection.
- Unrecovered mappings remain unknown.
- The Chinese corpora Yi Jing, Luoshu, Wu Xing, and Yin-yang remain separate. The formal 64-hexagram dataset is also separate from the Yi Jing textual corpus.
- Jewish Qabalah and Hermetic Qabalah remain distinct; Golden Dawn, Thoth/Crowley, Mathers, and Kircher remain individually identifiable.
- Setian, Valentinian, Basilidian, Qumran, Nag Hammadi, and Elephantine materials remain distinct.
- Gematria, Greek isopsephy, and Arabic abjad remain separate systems.
- Existing Blueprint layers, NETU perspectives, relation types, and topology registry remain cross-cutting structures; they are not replaced by this corpus list.

## Current inventory

The machine-readable registry is `app/src/main/assets/syntax/corpus-registry.json`. It currently defines 54 independent corpus containers spanning languages and scripts, letter-number systems, historical and religious traditions, classical Chinese corpora, mathematics, geometry, physical sciences, cosmology, cryptography, and SYNTAX engineering.

This is an initial recoverable inventory, not the full collection of material from previous conversations. Each corpus will be populated through source-aware atomic records with provenance and epistemic status.

## Next implementation stages

1. Preserve and validate corpus identities and cross-catalog placements.
2. Connect existing seed records to corpus IDs without duplicating their knowledge nodes.
3. Build browse/search UI over corpora and catalog placements.
4. Ingest recovered project knowledge in batches, preserving source and uncertainty.
5. Add cross-corpus relation proposals for review; do not auto-merge.
6. Decide whether and how to define weights only at a later explicit stage.
