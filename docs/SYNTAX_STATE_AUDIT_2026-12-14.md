# SYNTAX — audyt stanu i backlog 2026-12-14

## Zakres i źródło prawdy
Audyt wykonano na `main` przy HEAD `c02710cfe925d2dad417ba5162c9485239f141f5`. Odczytano:
- `README.md`, `docs/SYNTAX_AUTONOMOUS_DEVELOPMENT_LOOP_0.1.md`;
- `docs/SYNTAX_BLUEPRINT_1.0.md`, `docs/SYNTAX_MATHEMATICS_ARCHITECTURE_0.1.md`, `docs/NETU_CORE_0.2.md`;
- `docs/SYNTAX_DATA_MODEL_0.1.md`, `docs/SYNTAX_KNOWLEDGE_ARCHITECTURE_0.1.md`, `docs/SYNTAX_CORPUS_REGISTRY_0.2.md`;
- `docs/SYNTAX_AI_CORE_0.1.md`, `docs/SYNTAX_AI_PROVIDER_HUB_0.1.md`;
- kod Kotlin/WebView i `app/build.gradle.kts`;
- ostatnie commity, otwarte PR-y oraz workflow runs i artefakty.

## Fakty — stan implementacji
- Android: natywna `MainActivity.kt` uruchamia lokalne zasoby WebView przez `WebViewAssetLoader`; JavaScript i DOM storage są włączone. Package ID pozostaje `org.daitor.syntax`.
- Trwałość: README i Data Model potwierdzają `localStorage` jako rozwiązanie prototypowe. Room/SQLite nie jest wdrożone.
- Synchronizacja: kontrakt konfliktów i offline-first istnieje w dokumentacji; działająca synchronizacja dwukierunkowa nie jest potwierdzona.
- Matematyka: `discrete-core.js` implementuje m.in. bramki logiczne, selektor ternarny, symetrie kwadratu oraz operacje 2×2. Gałąź PR #8 dodaje kodek balanced ternary; nie jest częścią `main`.
- NETU: specyfikacja opisuje wektor 6D, macierz relacji 6×6, semantykę UNKNOWN odrębną od 0 i projekcję 6D→3D. PR #2 proponuje implementację projekcji. Normalizacja `A x` pozostaje nierozstrzygnięta.
- Geometria: istnieją modele i moduły dyskretne/symetrii; nie ma podstaw do uznania pełnej geometrii wielościanów i projekcji wielowarstwowej za ukończoną.
- Wiedza: rejestr deklaruje 54 niezależne kontenery korpusów. Gematria, izosefia i abżad są odrębnymi korpusami. Porządek chaldejski i tradycje porównawcze są opisane jako zakres katalogowania, nie jako kompletna, zweryfikowana baza źródłowa.
- AI: istnieją Global Input, rejestr providerów i walidacja endpointów. Dokumentacja wprost stwierdza brak aktywnego OAuth, połączenia modelowego, Responses API i routingu produkcyjnego.
- Automatyzacja: GitHub Actions wykonuje testy i debug build; nie jest autonomicznym projektantem funkcji.

## GitHub — stan na moment audytu
Ostatni commit `main`: `c02710cfe925d2dad417ba5162c9485239f141f5` (2026-12-12).
Otwarte PR-y:
- #8 Balanced Ternary Integer Codec — draft, gałąź `feat/balanced-ternary-codec`;
- #7 Keter–Stellarium Delta Projection — draft, baza `feat/android-stellarium-share-bridge`;
- #6 Stellarium Android Share Bridge — draft;
- #5 backup-first migration backlog;
- #4 morning review;
- #2 NETU 6D→3D projection;
- #1 current-state audit.

PR #8 ma workflow run `49145091570` zakończony sukcesem. Job `Build debug APK` oraz kroki walidacji Node zakończyły się sukcesem. Artefakt `syntax-mobile-debug`, ID `16689486316`, rozmiar 1,288,892 bajtów, wygaśnięcie 2026-12-27 18:11 UTC. To debug APK z gałęzi PR #8, nie wydanie produkcyjne i nie dowód testu na fizycznym telefonie.

Najnowszy harmonogramowy run na `main`: `49200687942`, conclusion `success`. Nie zastępuje walidacji zmian z otwartych gałęzi.

## Ocena względem wizji
Największa luka architektoniczna pozostaje między lokalnym prototypem WebView a docelowym KERNEL: trwała pamięć, wersjonowanie i kontrolowane repozytorium danych nie są wdrożone. Synchronizacja zależy od stabilnego modelu danych i nie powinna wyprzedzać migracji/backupów.

## Decyzja tego cyklu
Nie dodano kolejnej funkcji kodowej. Istnieje kilka otwartych, nakładających się PR-ów matematycznych i integracyjnych; dodanie kolejnego silnika zwiększyłoby ryzyko rozjazdu gałęzi i dublowania pracy. Wartość tego cyklu to audyt i aktualizacja priorytetów na podstawie rzeczywistych wyników CI.

## Backlog — kolejność
1. Przejrzeć i rozstrzygnąć PR #8; jego aktualny workflow oraz debug APK są zielone. Nie scalać automatycznie.
2. Przejrzeć PR #5 i zatwierdzić procedurę eksportu/backup/restore przed jakąkolwiek migracją.
3. Po ustabilizowaniu kontraktu danych wdrożyć adapter repozytorium i Room/SQLite bez destrukcyjnej migracji; testować round-trip i zachowanie UNKNOWN.
4. Dopiero potem projektować synchronizację dwukierunkową: event IDs, revisions, idempotencja, konflikt dwóch edycji tej samej base_revision, offline queue i jawny merge.
5. Uzupełnić testy NETU: porządek osi, projekcja P, zachowanie danych źródłowych oraz jawne UNKNOWN; nie definiować normalizacji `A x` bez decyzji.
6. Rozwijać korpusy historyczne przez rekordy źródłowe. Porządek chaldejski, gematria, izosefia i abżad pozostają odrębnymi tradycjami/systemami; analogie nie są dowodem historycznym ani naukowym.
7. Dopiero po stabilizacji danych uruchamiać integracje AI wymagające OAuth/sekretów; żadnych sekretów w APK, WebView ani repozytorium.

## Zmiany i bezpieczeństwo
Ten raport jest dokumentacją audytu. Nie zmieniono kodu aplikacji, package ID, licencji, kontraktów danych, synchronizacji ani bazy. Nie wykonano migracji i nie scalono żadnego PR.

## Testy i artefakty
- Testy: odczyt wyników CI; PR #8 workflow `49145091570` = success.
- Android build: `Build debug APK` w tym runie = success.
- APK: artefakt `16689486316`, `syntax-mobile-debug`, wygasa 2026-12-27 18:11 UTC.
- Test fizycznego urządzenia: niewykonany.
- Nowy kod produkcyjny: brak; cykl celowo ograniczony do audytu i backlogu.
