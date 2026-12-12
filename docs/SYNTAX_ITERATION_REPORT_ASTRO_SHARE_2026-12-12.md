# Raport iteracji — SYNTAX Astro Share Bridge

Data: 2026-12-12
Zakres: pierwszy transport Android Share pomiędzy aplikacjami a SYNTAX Mobile.
Gałąź: `feat/android-stellarium-share-bridge`
Pull Request: [#6](https://github.com/dawidtoronczak/DaiTor/pull/6) — Draft, bez scalania.

## Cel

Umożliwić użytkownikowi jawne przekazanie do SYNTAX treści tekstowej lub obrazu udostępnionego przez Androida, jako pierwszy kanał integracji Stellarium Mobile.

## Zmienione pliki

- `app/src/main/AndroidManifest.xml` — filtry ACTION_SEND dla text/plain i image/*; singleTop.
- `app/src/main/java/org/daitor/syntax/MainActivity.kt` — odbiór Intent, kolejka do czasu gotowości WebView, kopiowanie obrazu do prywatnego katalogu (limit 20 MiB), dostarczenie zdarzenia.
- `app/src/main/assets/syntax/index.html` — panel podglądu i ręczne przeniesienie tekstu do globalnego wejścia.
- `scripts/test-android-share-bridge.mjs` — 12 statycznych asercji kontraktu.
- `.github/workflows/android-build.yml` — krok uruchamiający test kontraktowy.
- `docs/SYNTAX_HYBRID_1.0.md` — moduły, kontrakty, przepływy, bezpieczeństwo, statusy i roadmapa.

## Commity

Zmiany zostały zapisane w kilku commitach na jednej gałęzi; końcowy HEAD PR należy sprawdzić w PR #6.

## Testy i build — stan przed uruchomieniem PR CI

- Test kontraktowy: dodany, 12 asercji.
- Kontrola statyczna wykonana na pobranej zawartości gałęzi: 12/12 asercji spełnionych.
- Oba osadzone skrypty JavaScript przeszły kontrolę składni w dodatkowej kontroli.
- Android `:app:assembleDebug` dla PR HEAD: jeszcze niepotwierdzony.
- Test na fizycznym urządzeniu: nie wykonany.
- Wcześniejszy udany build z `main` nie zawiera zmian PR #6 i nie jest APK z mostem Stellarium.

## Aktywacja walidacji Pull Request

- PR #3 (`ci: run SYNTAX validation on pull requests`) został scalony do `main` metodą squash, commit: `c02710cfe925d2dad417ba5162c9485239f141f5`.
- Workflow `.github/workflows/android-build.yml` ma teraz trigger `pull_request` dla zmian w aplikacji, skryptach, dokumentacji i konfiguracji Gradle/workflow.
- Po scaleniu PR #3 odświeżono dokumentację na tej gałęzi, aby wywołać walidację PR #6. Wynik tego uruchomienia należy odnotować po zakończeniu GitHub Actions.

## Artefakty APK

Nie deklarujemy jeszcze APK z tej iteracji. Artefakt z wcześniejszego buildu `main` nie zawiera mostu Astro Share Bridge.

## Bezpieczeństwo i ryzyka

- Bez sekretów, uprawnień lokalizacyjnych, zmian licencji, package ID, istniejących kontraktów danych, synchronizacji i migracji.
- Tekst jest prezentowany jako tekst, nie HTML.
- Brak automatycznego zapisu i wysyłania do AI.
- Obrazy trafiają do prywatnego katalogu aplikacji; polityka retencji i czyszczenia pozostaje do wdrożenia.
- Nie ma obsługi ACTION_SEND_MULTIPLE, OCR, parsera współrzędnych ani bezpośredniego API Stellarium.
- Samo ACTION_SEND nie potwierdza kryptograficznie, że nadawcą było Stellarium.
- Statyczne testy kontraktu nie zastępują kompilacji, testu instrumentacyjnego i próby na urządzeniu.

## Następny priorytet

1. Uzyskać zielony Android build dla PR HEAD.
2. Przetestować ręcznie tekst i obraz udostępniony z Stellarium Mobile na Androidzie.
3. Dodać politykę retencji obrazów.
4. Następnie zaprojektować parser SYNTAX-ASTRO/1.0, bez domyślania brakujących współrzędnych lub czasu obserwacji.
