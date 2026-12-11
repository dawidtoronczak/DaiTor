# SYNTAX Representation Bridge 0.1

Status: proposed implementation contract; no runtime claim yet.
Date: 2026-12-11
Depends on: Knowledge Architecture 0.1, Mathematics Architecture 0.1, NETU Core 0.2, AI Core 0.1.

## Purpose

The bridge connects intent, formal logic, mathematical structures, symbol representations and executable artifacts. It is not a single linear translator: each transition is an explicit, typed, versioned transformation with inputs, assumptions, validation and provenance.

## Pipeline

1. CAPTURE — preserve the original idea and its wording.
2. LOGIC — identify claims, entities, variables, constraints, premises and open questions.
3. SIF — normalize the problem into a versioned intermediate representation.
4. MATHEMATICS — bind formal types, domains, units, functions, matrices, vectors, proofs or algorithms where appropriate.
5. REPRESENTATION — bind Unicode text, graphemes, script, transliteration, phonetics, numeric assignments and alternate transcriptions as distinct records.
6. IMPLEMENTATION — generate a model, visualization, code, simulation, task plan or project artifact.
7. VALIDATION — run declared tests and record results.
8. MANIFESTATION — mark complete only after required validation passes.

Transitions are not mandatory for every object. A linguistic object may go directly from capture to representation; a numerical model may need SIF and mathematics but no phonetic layer.

## Separation of concerns

- KnowledgeNode stores a knowledge claim or concept.
- SIFObject is a normalized, potentially executable problem/model specification.
- RepresentationRecord stores a script/symbol/encoding representation.
- Mathematical objects remain typed mathematical entities, not strings.
- RelationEdge connects objects and must declare its relation type and epistemic status.
- A generated artifact is not evidence that the underlying claim is true.

## SIF lifecycle

CAPTURED → ANALYZING → FORMALIZED → DESIGNED → GENERATED → EXECUTING → VERIFYING → MANIFESTED.
BLOCKED means a required input, definition or permission is missing.
FAILED means execution or a required test failed.
MANIFESTED is forbidden unless the declared validation policy passes. A user may explicitly mark an item as exploratory, but this is not MANIFESTED.

## Representation principles

1. Unicode scalar/code point identity is distinct from glyph appearance, grapheme cluster, language, meaning and pronunciation.
2. A grapheme can contain multiple Unicode scalars. Never assume one visible character equals one code point.
3. Script, language, transliteration and IPA are separate fields with their own provenance.
4. Numeric values (gematria, isopsephy, abjad, other systems) are named assignments tied to a specific tradition, version, source and rule set. No universal numeric value is inferred.
5. Braille and Morse are transcriptions/encodings, not Unicode replacements and not phonetic values.
6. UTF-8, UTF-16 and UTF-32 are serialization encodings of Unicode text; they are not symbol meanings.
7. SymbolID is a stable internal identity. It does not replace Unicode.
8. S6 is a project-defined 6-bit code space (0–63). A value has meaning only within a declared profile and mapping table.
9. U64 is a separate 64-bit internal handle. The proposed 4–4–12–36–8 partition is NOT adopted; it requires validation.
10. The term “Rząd” is retained as an unresolved project concept. Its exact formal definition and relationship to SI and the Standard Model are not yet specified; no implementation semantics are assigned.

## Shared identity and provenance

All records use stable IDs, semantic versions, explicit status, source references and change history. Conflicting versions are retained and surfaced; no silent overwrite or averaging.

## Epistemic discipline

UNKNOWN is not zero, false or neutral. Analogy is not equivalence or causation. Historical/traditional correspondences must be attributed to their own corpus and source. A generated mapping remains proposed until verified.

## First implementation scope

- Publish machine-readable SIF and Representation contracts.
- Add CI validation for required fields and separation rules.
- Keep the existing app stable; do not yet replace its storage model.
- Next: add a read-only Representation Bridge view, then a controlled SIF editor and transformation runner.
- Defer symbol-value corpus population until source-backed mappings are collected.
- Keep the four 8×8 matrices deferred until the manual NETU Graph QA is completed.
