# SYNTAX — raport iteracji NETU 6D → 3D

Data: 2026-12-11  
Gałąź: `feat/netu-6d-projection`  
Pull Request: [#2 — feat(math): add tested NETU 6D → 3D projection](https://github.com/dawidtoronczak/DaiTor/pull/2)  
Commit implementacji: `8ba1026e4c9792da26b87e2de05aa5d658f0e8cc`  
Commit poprawki testu / zweryfikowany head: `3fb0c4868d78490b8fed1d42a15eb939a573496a`  
Baza: `main` @ `acf1b831aad865a7cb2b2451f121e6e82f15d42d`

## Zakres

Dodanie małej, czystej funkcji projekcji wektora sześciu osi NETU do trzech współrzędnych:

`[+X, -X, +Y, -Y, +Z, -Z] → [+X - -X, +Y - -Y, +Z - -Z]`

Funkcja przyjmuje wyłącznie sześć jawnych stanów `-1 | 0 | +1`. Odrzuca nieprawidłowy wymiar i wartości spoza dziedziny; w szczególności `null/UNKNOWN` nie jest zamieniane na zero. Wynik może zawierać wartości z zakresu -2…+2, ponieważ projekcja jest różnicą par współrzędnych.

## Pliki zmienione

- `app/src/main/assets/syntax/discrete-core.js` — `projectNetu6DTo3D`.
- `scripts/test-discrete-core.mjs` — testy wyniku, skrajnych wartości, złego wymiaru i UNKNOWN; porównywanie wyjątków po nazwie, aby uwzględnić izolowany kontekst Node VM.
- `.github/workflows/android-build.yml` — dodany trigger `pull_request` dla zmian dotyczących aplikacji, skryptów, dokumentacji i konfiguracji builda.
- `docs/SYNTAX_ITERATION_REPORT_2026-12-11.md` — ten raport.

## Fakty i rozróżnienia

- Specyfikacja NETU Core 0.2 definiuje porządek osi i macierz projekcji 6D→3D.
- Implementacja jest deterministycznym odwzorowaniem matematycznym; nie jest twierdzeniem o fizycznej strukturze Wszechświata.
- Korpusy historyczne i tradycyjne (porządek chaldejski, izosefia, gematria, abżad) pozostają warstwą wiedzy, a nie częścią tej funkcji obliczeniowej.

## Walidacja

- Stan bazowy przed zmianą: GitHub Actions run `48819130939` — success; wszystkie walidatory, testy i `:app:assembleDebug` zakończone sukcesem.
- Pierwszy PR run `48820512466` wykrył problem w asercji testu: wyjątek TypeError z kontekstu VM nie jest tym samym konstruktorem co TypeError test runnera.
- Poprawiono asercje w commit `3fb0c4868d78490b8fed1d42a15eb939a573496a`, sprawdzając nazwę wyjątku.
- Poprawiony PR run `48820745698` — **success**. Wszystkie kroki walidacji, testów JavaScript i Android build zakończone sukcesem.
- Test lokalny i build lokalny: niewykonane w tym środowisku; walidację wykonał GitHub Actions.

## Artefakty APK

- Bazowy debug APK z `main`: artifact ID `16539723315`, 1,288,448 bajtów.
- Debug APK z tej iteracji: artifact `syntax-mobile-debug`, ID `16542870893`, 1,288,637 bajtów; run `48820745698`; ważny do 2026-12-25.
- Artefakt jest buildem debug, nie podpisanym wydaniem produkcyjnym.

## Ryzyka i ograniczenia

- Projekcja redukuje sześć wartości do trzech różnic i nie jest odwracalna; oryginalny wektor należy zachować.
- Funkcja celowo nie definiuje normalizacji wyników do T; wartości ±2 są poprawnym wynikiem tej projekcji.
- Room/SQLite, synchronizacja dwukierunkowa i trwały dziennik zmian pozostają niewdrożone.
- Nie wykonano migracji ani zmian kontraktów danych.
- PR pozostaje otwarty i nie został scalony.

## Następny priorytet

Przegląd kontraktu trwałej pamięci: przygotować osobną, niedestrukcyjną ścieżkę eksportu/backup → Room/SQLite z testami zachowania stabilnych ID i pochodzenia danych. Synchronizację dwukierunkową pozostawić poza zakresem do czasu jawnej specyfikacji konfliktów.
