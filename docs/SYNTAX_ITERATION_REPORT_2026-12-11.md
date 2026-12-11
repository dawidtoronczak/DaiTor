# SYNTAX — raport iteracji NETU 6D → 3D

Data: 2026-12-11  
Gałąź: `feat/netu-6d-projection`  
Baza: `main` @ `acf1b831aad865a7cb2b2451f121e6e82f15d42d`

## Zakres

Dodanie małej, czystej funkcji projekcji wektora sześciu osi NETU do trzech współrzędnych:

`[+X, -X, +Y, -Y, +Z, -Z] → [+X - -X, +Y - -Y, +Z - -Z]`

Funkcja przyjmuje wyłącznie sześć jawnych stanów `-1 | 0 | +1`. Odrzuca nieprawidłowy wymiar i wartości spoza dziedziny; w szczególności `null/UNKNOWN` nie jest zamieniane na zero. Wynik może zawierać wartości z zakresu -2…+2, ponieważ projekcja jest różnicą par współrzędnych.

## Pliki zmienione

- `app/src/main/assets/syntax/discrete-core.js` — `projectNetu6DTo3D`.
- `scripts/test-discrete-core.mjs` — testy wyniku, skrajnych wartości, złego wymiaru i UNKNOWN.
- `.github/workflows/android-build.yml` — dodany trigger `pull_request` dla zmian dotyczących aplikacji, skryptów, dokumentacji i konfiguracji builda.
- Ten raport.

## Fakty i rozróżnienia

- Specyfikacja NETU Core 0.2 definiuje porządek osi i macierz projekcji 6D→3D.
- Implementacja jest deterministycznym odwzorowaniem matematycznym; nie jest twierdzeniem o fizycznej strukturze Wszechświata.
- Korpusy historyczne i tradycyjne (porządek chaldejski, izosefia, gematria, abżad) pozostają warstwą wiedzy, a nie częścią tej funkcji obliczeniowej.

## Walidacja

- Stan bazowy przed zmianą: GitHub Actions run `48819130939` — success; wszystkie kroki testów i `:app:assembleDebug` zakończone sukcesem.
- Bazowy artefakt APK: `syntax-mobile-debug`, artifact ID `16539723315`, 1,288,448 bajtów; wygasa 2026-12-25.
- Walidacja tej gałęzi: oczekuje na workflow uruchamiany przez Pull Request. Nie deklarować jej jako zaliczonej przed wynikiem GitHub Actions.
- Test lokalny i build lokalny: niewykonane w tym środowisku.

## Artefakty APK

- Istnieje debug APK z bazowego commita `acf1b83` (nie zawiera zmian tej iteracji).
- APK dla tej gałęzi zostanie potwierdzone dopiero po zakończeniu workflow PR.

## Ryzyka i ograniczenia

- Projekcja redukuje sześć wartości do trzech różnic i nie jest odwracalna; oryginalny wektor należy zachować.
- Funkcja celowo nie definiuje normalizacji wyników do T; wartości ±2 są poprawnym wynikiem tej projekcji.
- Room/SQLite, synchronizacja dwukierunkowa i trwały dziennik zmian pozostają niewdrożone.
- Nie wykonano migracji ani zmian kontraktów danych.

## Następny priorytet

Przegląd kontraktu trwałej pamięci: przygotować osobną, niedestrukcyjną ścieżkę eksportu/backup → Room/SQLite z testami zachowania stabilnych ID i pochodzenia danych. Synchronizację dwukierunkową pozostawić poza zakresem do czasu jawnej specyfikacji konfliktów.
