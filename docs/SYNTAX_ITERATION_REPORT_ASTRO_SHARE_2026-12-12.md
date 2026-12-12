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

Zmiany zostały zapisane w kilku commitach na jednej gałęzi; końcowy HEAD PR w chwili utworzenia: `c26c37389c3e2eaceb329d9cf4449961fdadddde`. Dodatkowy commit korygujący komunikat liczby asercji jest zapisany po utworzeniu PR; aktualny HEAD należy sprawdzić w PR #6.

## Testy i build

- Test kontraktowy: dodany, 12 asercji; **nieuruchomiony**.
- Walidacja JavaScript: **nieuruchomiona** w tym środowisku.
- Android `:app:assembleDebug`: **nieuruchomiony**.
- Test na fizycznym urządzeniu: **nie wykonany**.
- GitHub Actions dla PR HEAD: brak runu. Bazowy workflow na `main` nie ma triggera `pull_request`; proponowana zmiana triggera znajduje się w oddzielnym, niescalonym PR #3.
- Próba pobrania repozytorium do lokalnego środowiska testowego nie powiodła się z powodu braku rozwiązywania DNS dla github.com. Nie traktujemy tego jako testu kodu.

## Artefakty APK

Brak APK z tej iteracji. Nie deklarujemy, że istniejący APK z wcześniejszego buildu zawiera Astro Share Bridge.

## Bezpieczeństwo i ryzyka

- Bez sekretów, uprawnień lokalizacyjnych, zmian licencji, package ID, istniejących kontraktów danych, synchronizacji i migracji.
- Tekst jest prezentowany jako tekst, nie HTML.
- Brak automatycznego zapisu i wysyłania do AI.
- Obrazy trafiają do prywatnego katalogu aplikacji; polityka retencji i czyszczenia pozostaje do wdrożenia.
- Nie ma obsługi ACTION_SEND_MULTIPLE, OCR, parsera współrzędnych ani bezpośredniego API Stellarium.
- Samo ACTION_SEND nie potwierdza kryptograficznie, że nadawcą było Stellarium.
- Statyczne testy kontraktu nie zastępują kompilacji, testu instrumentacyjnego i próby na urządzeniu.

## Następny priorytet

1. Zapewnić uruchamianie PR workflow z bazowej gałęzi i uzyskać zielony Android build.
2. Przetestować ręcznie tekst i obraz udostępniony z Stellarium Mobile na Androidzie.
3. Dodać politykę retencji obrazów.
4. Następnie zaprojektować parser SYNTAX-ASTRO/1.0, bez domyślania brakujących współrzędnych lub czasu obserwacji.
