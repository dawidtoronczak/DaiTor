# SYNTAX SIF Engine 0.1

Status: first executable validation core; JavaScript API, no persistence or AI generation yet.

## API
- `SyntaxSIF.validateSifObject(record)` returns `{valid, errors, warnings}`.
- `SyntaxSIF.transitionSif(current, next, record)` checks the ordered lifecycle and exceptional recovery.
- `SyntaxSIF.isUnicodeScalar(value)` checks Unicode scalar range and excludes UTF-16 surrogate code points.
- `SyntaxSIF.validateS6Code(record)` checks a 6-bit value against an explicit profile and mapping status.
- `SyntaxSIF.transformationResult(output, metadata, validation, provenance, errors)` creates a standard operator result envelope.

## Lifecycle
Normal progression is one step at a time: CAPTURED → ANALYZING → FORMALIZED → DESIGNED → GENERATED → EXECUTING → VERIFYING → MANIFESTED.
BLOCKED and FAILED are exceptional states. Recovery from either returns to ANALYZING. MANIFESTED requires every required test to pass and non-empty provenance.

## Validation rules
- Required top-level SIF fields must exist.
- Inputs and variables must use declared types.
- Unknown type requires an explicit unknown_reason.
- Relations require one of STR/GEO/MAT/PHY/SEM/HIS/CAU/ANA/TRN and an epistemic status.
- Operations require id, operator and input_refs.
- S6 values are 0..63 and always belong to a named profile; DEFINED mappings require a SymbolID.
- Unicode scalar values exclude U+D800..U+DFFF.

## Limits
This version does not execute arbitrary expressions, evaluate mathematical operations, parse natural language, persist records, or call an AI provider. It validates contracts and lifecycle only. No user data is changed.
