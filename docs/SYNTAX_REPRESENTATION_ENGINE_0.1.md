# SYNTAX Representation Engine 0.1

This module creates inspectable text-representation records without claiming semantic equivalence.

## Implemented functions
- `SyntaxRepresentation.describeText(text)`: returns Unicode scalar values, hexadecimal labels, grapheme segmentation and UTF-8/16/32 representations.
- `SyntaxRepresentation.createTextRecord(input)`: creates a GRAPHEME representation record; transliteration and IPA fields are explicitly UNVERIFIED until sourced.
- `SyntaxRepresentation.validateRecord(record)`: checks identity, type, status, provenance container, Unicode scalar validity and source-backed numeric assignments.
- `SyntaxRepresentation.compareCodePointSequences(a,b)`: compares exact Unicode scalar sequences, not visual similarity or meaning.
- `SyntaxRepresentation.isUnicodeScalar(n)`: excludes surrogate code points.

## Critical distinctions
A displayed string may contain multiple Unicode scalars and multiple grapheme clusters. UTF-8 bytes, UTF-16 code units and UTF-32 scalar values are encodings/representations, not meanings. A transliteration or IPA string entered without a source is marked UNVERIFIED. Numeric assignments require system, tradition, rule-set and source IDs.

## Limits
No automatic translation, pronunciation inference, historical attribution, gematria/isopsephy/abjad assignment or Braille/Morse conversion is performed. Those require independently sourced rulesets and profiles.
