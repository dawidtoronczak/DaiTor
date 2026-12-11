# SYNTAX Translation Engine 0.1

## Cel
Wykonywać jawne, wersjonowane transformacje między profilami reprezentacji. Silnik nie zgaduje transliteracji, wymowy ani wartości liczbowych.

## Reguła transformacji
Każda reguła zawiera: `id`, `version`, `source_profile`, `target_profile`, `mapping`, `status`, `lossiness`, `provenance`.

Statusy: PROPOSED, VERIFIED, DEPRECATED, REJECTED. Domyślnie wykonywane są wyłącznie reguły VERIFIED. Regułę PROPOSED można uruchomić jedynie jawnie w trybie testowym.

## Wyniki
- APPLIED — pełne odwzorowanie.
- PARTIAL — część wejścia pozostała bez zmian; wszystkie nierozpoznane fragmenty są raportowane.
- BLOCKED — reguła nie została zweryfikowana.
- REJECTED — błędna reguła.
- STOPPED — przerwany łańcuch transformacji.

## Odwracalność
LOSSLESS, LOSSY, CONTEXT_DEPENDENT i UNKNOWN są osobnymi stanami. Odwrócenie mapowania jest dozwolone tylko wtedy, gdy jest ono różnowartościowe. Samo odwrócenie techniczne nie dowodzi odwracalności językowej ani semantycznej.

## Granice
Silnik 0.1 nie zawiera jeszcze profili alfabetów, historycznych tabel transliteracji, IPA, gematrii, izopsefii ani abżadu. Nie tworzy ich automatycznie. Każdy profil i reguła muszą zostać wprowadzone z pochodzeniem i testami.
