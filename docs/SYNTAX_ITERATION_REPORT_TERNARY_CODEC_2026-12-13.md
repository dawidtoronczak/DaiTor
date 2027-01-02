# SYNTAX — raport iteracji: kodek ternarny zrównoważony

Data: 2026-12-13
Baza: `main` @ `c02710cfe925d2dad417ba5162c9485239f141f5`
Gałąź: `feat/balanced-ternary-codec`
Status: propozycja w PR; bez scalania.

## Audyt stanu faktycznego

| Obszar | Stan potwierdzony na `main` | Ocena |
|---|---|---|
| Android/Kotlin/WebView | `MainActivity.kt` uruchamia lokalny interfejs WebView; JavaScript i DOM storage są aktywne. | Prototyp działa w modelu lokalnej powłoki; brak testu urządzeniowego w tym cyklu. |
| KERNEL | Istnieją moduły JS, rejestry i kontrakty; nie znaleziono dowodu na jeden kompletny, izolowany i wersjonowany kernel aplikacyjny. | Częściowy / architektura i moduły. |
| Pamięć | README jawnie wskazuje `localStorage`; Room/SQLite nie są wdrożone. | Brak docelowej trwałej warstwy bazy. |
| Synchronizacja | Model ChangeEvent i konfliktów jest opisany, lecz synchronizacja dwukierunkowa nie jest wdrożona. | Specyfikacja, nie funkcja. |
| Ternarność | Istnieje selektor stanów -1/0/+1; PR #2 proponuje projekcję NETU 6D→3D, ale nie jest scalony. Brak konwersji liczby całkowitej do/z zapisu zrównoważonego w kodzie `main`. | Mała luka nadająca się do bezpiecznego zamknięcia. |
| Macierze osiowe | NETU 6×6 i projekcja 6D→3D są opisane; seed zawiera jawny przykład macierzy. Reguła normalizacji wyniku pozostaje nierozstrzygnięta. | Częściowa. |
| Geometria | Są symetrie kwadratu 2D i moduły organizacji/topologii; pełny model przestrzenny i dalsze bryły nie są potwierdzone. | Częściowa. |
| Wiedza | Istnieją katalogi, seed, schemat i walidatory. Porządek chaldejski, izosefia, gematria i abżad są opisane jako domeny/korpusy; pełny zweryfikowany kalkulator wielosystemowy nie jest potwierdzony. | Częściowa; pochodzenie i warianty wymagają dalszej pracy. |
| AI | Rejestr providerów i walidacja URL istnieją. README/kod nie potwierdzają bezpiecznej, kompletnej i działającej integracji produkcyjnej z dostawcami. | Rejestr / prototyp. |
| Automatyzacja | GitHub Actions wykonuje walidacje, testy i debug build; pętla rozwoju dokumentuje audyt i PR, ale nie jest autonomicznym agentem działającym stale. | CI istnieje; samodoskonalenie wymaga nadzorowanych iteracji. |

## Kontrola repozytorium i CI przed zmianą

- Odczytano README, pętlę rozwoju 0.1, Blueprint 1.0, architekturę matematyczną i wiedzy, Data Model, NETU Core, kod rdzenia dyskretnego, testy i workflow.
- Odczytano ostatnie commity, otwarte PR-y #1, #2, #4, #5, #6, #7 oraz zamknięty PR #3.
- Najnowszy harmonogram na `main`: workflow run `49056919959`, zakończony `success`; wszystkie kroki testów i `:app:assembleDebug` zakończone sukcesem.
- Artefakt bazowy `syntax-mobile-debug`: ID `16651812826`, 1,288,422 bajty, SHA-256 `49adc2c0ae6ae3eb0f10e46063c3e8aa0b3db80aabe752bb65c21876084c9c98`, ważny do 2026-12-27.
- Otwarte PR-y pozostają niezależnymi propozycjami; nie zmieniano ich gałęzi ani baz.

## Wybrane usprawnienie

Dodano jawny kodek dla liczb całkowitych w systemie zrównoważonym o podstawie 3:
- cyfry: `-1, 0, +1`;
- `encodeBalancedTernary(n)` zwraca cyfry od najbardziej znaczącej do najmniej znaczącej;
- `decodeBalancedTernary(digits)` odtwarza wartość;
- zakres wejściowy/wyjściowy ograniczony do bezpiecznych liczb całkowitych JavaScript;
- pusty zapis, nieprawidłowe cyfry, ułamki i przepełnienie są odrzucane.

Uzasadnienie: uzupełnia realną lukę między reprezentacją ternarną w seedzie wiedzy a działającym rdzeniem obliczeniowym. Nie wymaga zmiany schematu, pamięci, synchronizacji ani UI.

## Pliki zmienione

- `app/src/main/assets/syntax/discrete-core.js` — `encodeBalancedTernary`, `decodeBalancedTernary`.
- `scripts/test-discrete-core.mjs` — przykłady, testy round-trip dla -1000…1000, granice MAX/MIN_SAFE_INTEGER, błędne dane i przepełnienie.
- `docs/SYNTAX_ITERATION_REPORT_TERNARY_CODEC_2026-12-13.md` — ten raport.

## Fakty, definicje i granice

- Definicja matematyczna: wartość zapisu to suma cyfr pomnożonych przez odpowiednie potęgi 3.
- Implementacja jest konwerterem reprezentacji liczb całkowitych, nie nową arytmetyką ternarną ani dowodem na fizyczną ternarność Wszechświata.
- `UNKNOWN` nie jest cyfrą i nie jest zamieniane na zero.
- Kodek używa dokładnych bezpiecznych liczb całkowitych JavaScript; nie obsługuje ułamków ani wartości poza tym zakresem.
- Tradycyjne systemy liczbowe i symboliczne pozostają odrębnymi korpusami. Kodek nie wprowadza mapowania gematrii, izosefii ani abżadu.

## Walidacja

- Testy lokalne: niewykonane — środowisko tej iteracji nie ma checkoutu repozytorium.
- GitHub Actions: uruchomione dla PR; wynik i artefakt APK należy odczytać po zakończeniu.
- Android build: wymagany w workflow; nie należy uznawać go za zaliczony przed raportem CI.
- Nie zmieniono licencji, package ID, kontraktów danych, localStorage, synchronizacji ani migracji.

## Ryzyka i ograniczenia

- Konwersja do Number ogranicza precyzję do `Number.MAX_SAFE_INTEGER`; większe liczby wymagają osobnego API opartego na BigInt i odrębnej decyzji kompatybilności.
- API zwraca tablicę cyfr MSB-first; konsumenci muszą respektować tę kolejność.
- Nie przeprowadzono testu na fizycznym Androidzie.
- Nie wykonano migracji, eksportu danych, zmian synchronizacji ani operacji destrukcyjnych.

## Kolejny priorytet

Dokończyć przegląd i akceptację backup-first: inwentaryzacja wszystkich kluczy localStorage, wersjonowany eksport JSON i import w trybie dry-run z testem round-trip. Dopiero po zatwierdzeniu formatu kopii i rollbacku rozpocząć adapter pamięci i Room. Synchronizację dwukierunkową pozostawić osobnym etapem.
