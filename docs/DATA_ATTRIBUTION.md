# Data attribution and licence notes

## Periodic table element seed

The 118-element seed in `PeriodicTableSeed.kt` is adapted from:

- Bowserinator, **Periodic-Table-JSON**, `PeriodicTableJSON.json`
- https://github.com/Bowserinator/Periodic-Table-JSON
- Upstream licence: **Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)**
- Licence text: https://creativecommons.org/licenses/by-sa/3.0/

The upstream project states that an asterisk prefixed to a semantic electron configuration means that the configuration has not been confirmed. PSA strips the display marker but preserves the `predicted` evidence grade in the database.

The Polish element names are a translation layer maintained by SYNTAX. The upstream dataset's conventional group and period fields are preserved as supplied. The group-3 treatment of the f-block is a layout/indexing convention, not a claim that the long-form table's group-3 placement question has been conclusively settled.

This adapted data portion must retain attribution and be distributed under CC BY-SA 3.0 or a compatible licence when redistributed. This notice does not imply endorsement by the upstream author.

## Cross-checks

The recognized element set and conventional 18-group table structure are cross-checked against the IUPAC periodic table:
https://iupac.org/what-we-do/periodic-table/

The IUPAC table notes that group-3 placement has been a subject of discussion. PSA therefore records the chosen indexing convention explicitly rather than treating it as a chemical property.

## Scope

Only element identity, periodic coordinates, broad category labels and electron-configuration strings are imported in this initial seed. The source's summaries, photographs and image URLs are not copied.
