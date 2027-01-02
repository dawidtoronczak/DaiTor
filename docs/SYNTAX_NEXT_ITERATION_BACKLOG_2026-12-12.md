# SYNTAX — backlog następnej bezpiecznej iteracji

Data: 2026-12-12  
Baza audytu: `main` @ `acf1b831aad865a7cb2b2451f121e6e82f15d42d`  
Status: backlog / propozycja techniczna; bez zmiany kodu aplikacji.

## Dlaczego nie wdrażamy teraz Room ani synchronizacji

Audyt potwierdza, że prototyp Android używa `localStorage` WebView. Docelowy model danych opisuje stabilne identyfikatory, rewizje, zdarzenia zmian i pochodzenie, ale nie potwierdzono kompletnej ścieżki eksportu/odtworzenia ani wdrożonej migracji Room/SQLite. Istniejące PR-y #1–#4 pozostają otwarte; PR #2 dotyczy matematyki, #3 walidacji PR, a #4 dokumentuje audyt. Nie należy tworzyć konkurencyjnych zmian w tych samych obszarach ani omijać decyzji właściciela.

## Następny bezpieczny zakres: eksport/odtworzenie przed migracją

**Cel:** zapewnić użytkownikowi możliwość wykonania kopii danych prototypu i sprawdzenia jej integralności, zanim zmieni się backend pamięci.

### Zakres minimalny

1. Zidentyfikować wszystkie klucze i formaty danych faktycznie używane przez `localStorage`; nie zakładać, że istnieje tylko jeden schemat.
2. Zaprojektować wersjonowany format eksportu JSON z metadanymi: wersja formatu, data eksportu, wersja aplikacji oraz jawna lista kolekcji.
3. Zachować identyfikatory rekordów, relacje, kolejność/historię, pochodzenie (`provenance`) i nieznane pola bez cichego przekształcania.
4. Odróżniać brak pola, `null`, jawne zero i `UNKNOWN`; nie normalizować ich do jednej wartości.
5. Walidować import w trybie podglądu; nie nadpisywać danych użytkownika automatycznie.
6. Wykonać round-trip export → import → export i porównać semantyczną zawartość.
7. Dodać przypadki: pusty magazyn, niepełny rekord, nieznane pole, niepoprawny JSON, nieobsługiwana wersja i przerwana kopia.
8. Dopiero po testach uzgodnić UX zapisu kopii poza prywatnym katalogiem aplikacji i jej przywracania.

### Kryteria akceptacji

- Eksport nie wysyła danych do sieci.
- Eksport nie zawiera sekretów ani tokenów dostawców AI.
- Import domyślnie działa bez zapisu (dry-run/podgląd).
- Każda niezgodność jest raportowana; błędny plik nie powoduje częściowego nadpisania.
- Test round-trip zachowuje identyfikatory, relacje i pochodzenie.
- Stary magazyn pozostaje nietknięty do jawnego zatwierdzenia importu.
- Istnieje test odtworzenia z kopii oraz opis rollbacku.

## Bramka przed Room/SQLite

Room/SQLite można rozpocząć dopiero po:
- zaakceptowaniu formatu kopii i polityki kompatybilności wstecznej;
- dodaniu adaptera repozytorium oddzielającego UI od magazynu;
- przetestowaniu migracji na kopiach reprezentatywnych danych;
- weryfikacji liczby i integralności rekordów po migracji;
- zdefiniowaniu bezpiecznego rollbacku.

Synchronizacja dwukierunkowa pozostaje osobnym etapem. Wymaga zatwierdzenia stabilnych ID, rewizji, idempotencji, tombstone'ów, konfliktów, trybu offline i audytu. Nie implementować jej w ramach zadania backupu.

## Pozostałe decyzje właściciela

- D-01: rozstrzygnąć, czy `PSYCHIC` i `PSYCHOLOGICAL` są odrębnymi perspektywami, czy jedna z nazw jest kanoniczna.
- D-02: zatwierdzić status `NETU_CORE_0.2` względem Blueprint 1.0; operatorów U/S/T/C/P nie traktować jako globalnego kontraktu przed decyzją.
- Zachować rozdzielenie NETU 6×6, macierzy M1–M4 8×8 i modeli I Ching/Luoshu/Wu Xing.

## Fakty, modele i analogie

- Fakt implementacyjny: README na bazowym `main` deklaruje localStorage WebView i brak Room/SQLite oraz synchronizacji dwukierunkowej.
- Model projektowy: wersjonowany backup i round-trip są proponowanym zabezpieczeniem migracji, nie istniejącą funkcją.
- Tradycje symboliczne (porządek chaldejski, gematria, izosefia, abżad) wymagają osobnych, źródłowych korpusów i jawnych wariantów. Podobieństwa między nimi lub z geometrią/fizyką pozostają analogiami, nie dowodami naukowymi.

## Wyniki audytu CI

- Najnowszy harmonogramowy workflow bazowego `main`: run [48920877214](https://github.com/dawidtoronczak/DaiTor/actions/runs/48920877214), zakończony sukcesem.
- 27/27 kroków joba zakończonych sukcesem, w tym 14 walidacji/testów JavaScript oraz `:app:assembleDebug`.
- Debug APK: `syntax-mobile-debug`, artifact ID `16593390442`, 1 288 445 B; wygaśnięcie 2026-12-26 02:44 UTC. To artefakt debug, bez testu instalacji na fizycznym urządzeniu.
- W tym cyklu nie zmieniono kodu, kontraktów danych, pakietu, licencji ani synchronizacji. Nie wykonano migracji.

## Ryzyka i ograniczenia

- Niepełna inwentaryzacja kluczy localStorage może prowadzić do pominięcia danych.
- JSON może zawierać dane wrażliwe; eksport musi mieć jasne ostrzeżenie i pozostać lokalny.
- Nieznane pola i wersje wymagają polityki zachowania lub odrzucenia, nigdy cichego usuwania.
- Zielony CI nie zastępuje testu na fizycznym Androidzie.
- Brak potwierdzenia kompletnego silnika obliczeniowego dla porządku chaldejskiego, izosefii, gematrii i abżadu; obecność nazw/korpusów nie oznacza implementacji wszystkich wariantów.

## Decyzja iteracji

Nie wdrażano ryzykownej migracji ani nie dublowano funkcji z otwartych PR-ów. Zapisano jednoznaczny backlog z kryteriami akceptacji dla następnego małego zadania: lokalny eksport/odtworzenie z testem round-trip. PR pozostaje niescalony.
