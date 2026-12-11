# SYNTAX Data Model 0.1 — kontrakt danych

Status: projekt architektoniczny do implementacji. Nie oznacza, że baza Room/SQLite jest już wdrożona.

## 1. Zasada

Treść jest niezależna od interfejsu. Jeden rekord wiedzy może być renderowany jako tekst, karta, tabela, graf, macierz, wykres, geometria lub oś czasu. Reprezentacje nie przechowują własnych kopii prawdy — odczytują ten sam model danych.

## 2. Główne encje

| Encja | Odpowiedzialność |
|---|---|
| KnowledgeNode | Pojęcie, obiekt, liczba, symbol, model lub hipoteza |
| RelationEdge | Relacja między dwoma węzłami |
| Source | Publikacja, tekst, URL, archiwum, strona lub obserwacja |
| Corpus | Odrębny korpus tradycji / języka / nauki |
| Layer | Jedna z 12 warstw treści |
| Perspective | Jedna z 7 perspektyw analizy |
| Representation | Widok danych, np. tabela, graf lub macierz |
| MatrixModel | Definicja macierzy, wymiar, porządek osi i semantyka komórek |
| MatrixCell | Wartość komórki wraz z pochodzeniem |
| Transformation | Operacja z wejściem, parametrami i wynikiem |
| Project | Projekt użytkownika |
| Task | Zadanie projektu |
| ChangeEvent | Niezmienny zapis zmiany |

## 3. Zasady identyfikacji i wersjonowania

- Każda encja ma stabilny UUID.
- Każdy rekord ma created_at, updated_at, schema_version i revision.
- Zmiana treści nie usuwa poprzedniej wersji; tworzy ChangeEvent.
- Źródła i relacje przechowują provenance: skąd pochodzi wpis, kto/który proces go utworzył i na jakiej podstawie.
- Identyfikatory są niezależne od nazw, ponieważ nazwy i transliteracje mogą się zmieniać.

## 4. Minimalny kontrakt KnowledgeNode

```json
{
  "id": "uuid",
  "type": "concept",
  "layer_ids": ["L03"],
  "corpus_ids": [],
  "name": {"pl": "Przykładowe pojęcie"},
  "definition": {"pl": "Opis obiektu"},
  "properties": {},
  "epistemic_status": "UNVERIFIED",
  "source_ids": [],
  "provenance": {"created_by": "user", "method": "manual"},
  "revision": 1,
  "schema_version": "0.1"
}
```

Status epistemiczny dotyczy treści twierdzenia, a nie jakości osoby, która je dodała.

## 5. Minimalny kontrakt RelationEdge

```json
{
  "id": "uuid",
  "from_node_id": "uuid",
  "to_node_id": "uuid",
  "type": "MAT",
  "direction": "directed",
  "weight": null,
  "state": 1,
  "epistemic_status": "MATHEMATICAL_DEFINITION",
  "source_ids": [],
  "provenance": {},
  "revision": 1
}
```

Dla macierzy NETU wartość state może być -1, 0, +1 albo UNKNOWN. UNKNOWN musi być reprezentowane osobno, np. przez null + jawny status unknown; nigdy nie kodować go jako 0.

## 6. MatrixModel i MatrixCell

MatrixModel przechowuje: id, nazwę, wymiar, ordered_axis_ids, value_domain, unknown_policy, rule_version, description.

MatrixCell przechowuje: matrix_id, row_axis_id, column_axis_id, state, source_ids, provenance, revision.

Dla modelu NETU Core 0.2:
- wymiar 6×6;
- kolejność osi: +X, −X, +Y, −Y, +Z, −Z;
- stan: −1, 0, +1, UNKNOWN;
- 0 oznacza jawnie przyjętą neutralność;
- UNKNOWN oznacza brak rozstrzygnięcia lub brak danych.

## 7. ChangeEvent — historia i synchronizacja

Każda zmiana jest zdarzeniem: event_id, entity_id, entity_type, operation, payload, base_revision, created_at, device_id, actor, provenance.

Synchronizacja dwukierunkowa nie może działać jako „ostatni zapis wygrywa” bez kontroli. Jeśli dwie edycje pochodzą od tej samej base_revision, system tworzy konflikt do rozstrzygnięcia. Nie usuwa żadnej z wersji. Merge wymaga jawnej reguły lub decyzji użytkownika.

## 8. Offline-first

- Odczyt i zapis podstawowych rekordów działają lokalnie bez sieci.
- Kolejka zmian oczekujących na synchronizację jest trwała.
- Synchronizacja jest osobną usługą i nie jest warunkiem działania aplikacji.
- Konflikty są widoczne i rozwiązywane jawnie.
- Eksport/import JSON zachowuje identyfikatory, wersje, relacje i pochodzenie.

## 9. Walidacja

- Relacja nie może wskazywać nieistniejącego węzła.
- Macierz musi mieć określony porządek osi.
- Wartość spoza dziedziny jest błędem.
- Brak danych nie może być automatycznie zamieniony na zero.
- Projekcja musi wskazać transformację i przechować oryginalny wektor.
- Wynik operatora musi zachować identyfikatory wejść i wersję reguły.

## 10. Granice obecnej implementacji

Obecny prototyp Android wykorzystuje WebView i statyczne zasoby; lokalny katalog demonstracyjny nie jest jeszcze trwałą bazą Room. Ten dokument określa docelowy kontrakt danych. Kolejny etap implementacji to adapter repozytorium danych, potem SQLite/Room i migracje schematu.
