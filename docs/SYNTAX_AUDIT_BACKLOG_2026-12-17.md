# SYNTAX — audyt i bramka integracyjna 2026-12-17

## Decyzja cyklu

Nie dodano kodu produkcyjnego. Na dzień audytu istnieje 10 otwartych PR (#1, #2, #4–#11). Kilka z nich dotyczy podstawowych kontraktów, geometrii, pamięci i projekcji; dokładanie następnej funkcji przed przeglądem kolejki zwiększa ryzyko rozbieżnych gałęzi. Bezpiecznym usprawnieniem jest jawna bramka integracyjna i uporządkowanie backlogu. Ten raport nie scala żadnej zmiany.

## Źródła sprawdzone

- `docs/SYNTAX_AUTONOMOUS_DEVELOPMENT_LOOP_0.1.md`
- `README.md`, `docs/SYNTAX_BLUEPRINT_1.0.md`
- `docs/SYNTAX_MATHEMATICS_ARCHITECTURE_0.1.md`, `docs/NETU_CORE_0.2.md`
- `docs/SYNTAX_DATA_MODEL_0.1.md`, `docs/SYNTAX_KNOWLEDGE_ARCHITECTURE_0.1.md`, `docs/SYNTAX_CORPUS_REGISTRY_0.2.md`
- `docs/SYNTAX_AI_CORE_0.1.md`, `docs/SYNTAX_AI_PROVIDER_HUB_0.1.md`
- `app/src/main/java/org/daitor/syntax/MainActivity.kt`, `.github/workflows/android-build.yml`
- Ostatnie commity `main`, wszystkie otwarte PR-y oraz ostatnie workflow runs i artefakty.

## Stan faktyczny względem wizji

| Obszar | Fakt potwierdzony |
|---|---|
| Android/Kotlin/WebView | Istnieje `MainActivity.kt`, WebViewAssetLoader i lokalny interfejs z assets. |
| KERNEL | Dokumentacja opisuje architekturę; nie ma dowodu kompletnego KERNEL jako spójnego runtime. |
| Trwała pamięć | README mówi o localStorage WebView. Room/SQLite nie są wdrożone. |
| Synchronizacja | Model ChangeEvent jest opisany, ale synchronizacja dwukierunkowa nie jest wdrożona. |
| Ternarność | `discrete-core.js` jest w main; kodek integer z PR #8 pozostaje poza main. |
| Macierze osiowe | NETU opisuje 6 osi i macierz 6×6; 0 i UNKNOWN są odrębne. Nie wolno dopisywać normalizacji `y=A x` bez decyzji. |
| Geometria | Istnieją moduły transformacji dyskretnych; PR #10 dodaje testy niezmienników kwadratu, ale nie jest pełnym silnikiem geometrii 3D. |
| Wiedza | Rejestr wskazuje 54 kontenery. To kontenery, nie kompletne ani zweryfikowane korpusy. Porządek chaldejski, izosefia, gematria i abżad muszą pozostać odrębnymi systemami z własnymi źródłami i wariantami. |
| AI | Rejestr/provider hub istnieje; dokumentacja jawnie wskazuje brak aktywnego połączenia modelowego, OAuth i routingu. |
| Automatyzacja | GitHub Actions wykonuje testy i debug build; nie tworzy samodzielnie nowych funkcji. |

## Ostatnie potwierdzone CI i APK

- `main`: workflow run **49952974136**, 2026-12-17, conclusion **success**, SHA `c02710cfe925d2dad417ba5162c9485239f141f5`.
- PR #11: workflow run **49870746706**, conclusion **success**, SHA `aa73629c8162facc2f772fb1754d5eb715171327`; artefakt `syntax-mobile-debug`, ID **17033444170**, 1,288,443 bajtów, ważny do 2026-12-30.
- Main run artifact: `syntax-mobile-debug`, ID **17070780911**, 1,288,444 bajtów, ważny do 2026-12-31.
- Są to debug APK z CI, nie wydania produkcyjne ani potwierdzenie testu na fizycznym urządzeniu.

Workflow PR #11 przechodzi pełny zestaw walidacji Node i `gradle :app:assembleDebug`; bieżący main nightly również zakończył się sukcesem. Nowy raport dokumentacyjny otrzyma własny workflow po otwarciu PR.

## Otwarte PR-y — kolejność przeglądu

Aktualnie otwarte: #1, #2, #4, #5, #6, #7, #8, #9, #10, #11 (10 PR-ów; #3 nie figuruje na liście otwartych).

1. **Najpierw #5 — backup-first.** Ustalić zakres eksportu, walidację, integralność, round-trip i odtwarzanie bez nadpisywania danych.
2. **Następnie #8 i #2 — matematyka.** Przegląd kontraktów i testów; zachować oddzielne UNKNOWN, zakresy wyników i provenance.
3. **Następnie #10 — geometria.** Sprawdzić testy transformacji i ich zgodność z istniejącym API.
4. **Dopiero po tym #6 i #7 — integracje Android/Stellarium i projekcja.** Sprawdzić uprawnienia, cykl życia i brak wycieku kontekstu.
5. **#1, #4, #9, #11 oraz ten raport — audyty.** Skonsolidować decyzje i zamknąć duplikujące się raporty po zatwierdzeniu przez właściciela.

Powyższa kolejność jest rekomendacją techniczną, nie automatycznym zatwierdzeniem ani scaleniem PR.

## Kryteria wejścia do implementacji KERNEL / Room

- zaakceptowany, testowany eksport/odtworzenie danych localStorage;
- spis kluczy i formatów danych wraz z rozpoznaniem wersji;
- fixture zawierający rekordy, relacje, macierze, rozmowy i ustawienia bez sekretów;
- test round-trip i test przerwanego/niepoprawnego importu;
- brak zmian kontraktów UUID/revision/provenance bez jawnej migracji;
- plan rollbacku i kopia przed jakąkolwiek migracją.

## Ryzyka i ograniczenia

- Wszystkie PR-y bazują na stanie, w którym `main` nadal wskazuje `c02710c`; nie zakładać, że funkcje z PR są już w aplikacji.
- Duża liczba otwartych PR-ów zwiększa ryzyko rozjazdu baz i konfliktów.
- Sama dokumentacja Data Model nie jest implementacją bazy ani synchronizacji.
- Nazwy tradycji i kontenerów korpusów nie dowodzą historycznej równoważności. Analogii nie wolno zapisywać jako faktów.
- Nie wykonano migracji, nie zmieniono licencji, package ID, kontraktów ani synchronizacji.

## Następny priorytet

Przegląd i doprowadzenie PR #5 do testowalnego planu backup/restore. Do czasu jego akceptacji nie rozpoczynać Room/SQLite ani synchronizacji. Po akceptacji wybrać jeden mały, odwracalny adapter pamięci z testami round-trip.
