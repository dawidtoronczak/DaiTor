# SYNTAX — Uniwersalny kontrakt danych 0.1

## Cel
Ten kontrakt łączy warstwę wiedzy, SIF, operatorów, pipeline, reprezentację, przyszłą bazę danych i interfejs. Definiuje wspólny kształt obiektu, żądania operacji, wyniku, pochodzenia i walidacji.

## Pięć reguł nadrzędnych
1. Tożsamość obiektu jest stabilna i nie zależy od tytułu, symbolu ani katalogu.
2. Status epistemiczny jest oddzielony od statusu wykonania.
3. UNKNOWN nie jest zerem, fałszem, neutralnością ani pustą wartością.
4. Wynik operacji jest osobnym rekordem; nie nadpisuje wejścia.
5. Wynik EXECUTED wymaga pozytywnej walidacji i pochodzenia.

## Wspólne encje
- **SyntaxObject** — obiekt wiedzy, model, idea, projekt, symbol lub inna encja.
- **ProvenanceRef** — źródło i dokładny zakres twierdzenia, które wspiera.
- **OperationRequest** — żądanie wykonania konkretnego operatora w konkretnej wersji.
- **OperationResult** — niezmienny zapis wyniku, błędu lub blokady.
- **TypedValue** — wartość z jawnym typem; jednostka i dziedzina są jawne, gdy mają zastosowanie.
- **ValidationReport** — raport testów i kontroli.

## Przykładowy przepływ
`SyntaxObject → OperationRequest → Operator → OperationResult → ValidationReport`

Wynik nie staje się faktem tylko dlatego, że program go obliczył. Jego status epistemiczny zależy od rodzaju twierdzenia i dowodów; status walidacji mówi wyłącznie, czy określone kontrole przeszły.

## Rozdzielenie dwóch statusów
- Epistemiczny: FACT, MATHEMATICAL_DEFINITION, THEOREM, PROVED_RESULT, COMPUTATIONALLY_VERIFIED, SCIENTIFIC_MODEL, HISTORICAL_DESCRIPTION, TRADITIONAL_CLAIM, HYPOTHESIS, INTERPRETATION, ANALOGY, UNVERIFIED, UNKNOWN.
- Wykonawczy: CAPTURED, ANALYZING, FORMALIZED, DESIGNED, GENERATED, EXECUTING, VERIFYING, MANIFESTED, BLOCKED, FAILED.

Nie wolno używać statusu wykonawczego jako oceny prawdziwości.

## Implementacja 0.1
Pliki:
- `app/src/main/assets/syntax/universal-contract.json` — deklaracja kontraktu.
- `app/src/main/assets/syntax/universal-contract.js` — walidator kontraktu.
- `scripts/test-universal-contract.mjs` — testy regresyjne.

Walidator sprawdza wymagane pola, typy podstawowe, kontrolowane statusy, daty, pochodzenie i zgodność wyniku z walidacją. To pierwsza warstwa zgodności, nie pełny JSON Schema Draft ani baza danych. Następny etap rozszerzy walidację relacji, katalogów, typowanych wartości i migracji.

## Granice
Kontrakt 0.1 nie implementuje jeszcze Room/SQLite, synchronizacji, konfliktów wielowersyjnych ani automatycznego NLP. Nie zmienia istniejącego formatu SIF ani danych localStorage; stanowi wspólny adapter docelowy.
