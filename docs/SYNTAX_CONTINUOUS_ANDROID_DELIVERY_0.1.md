# SYNTAX — ciągłe budowanie i dostarczanie Android 0.1

## Cel

Każda zmiana kodu na gałęzi repozytorium ma przejść kontrolę, kompilację debug APK i opublikowanie artefaktu. Telefon ma później umieć sprawdzić dostępność nowszej kompilacji, pobrać ją i uruchomić systemowy instalator Androida.

## Obecny etap — CI

Workflow `.github/workflows/android-build.yml`:
- uruchamia się po zmianach na gałęziach, w PR do main, ręcznie i według harmonogramu;
- wykonuje testy JavaScript i walidatory projektu;
- buduje ` :app:assembleDebug `;
- nadaje wersję opartą o numer przebiegu Actions;
- publikuje `syntax-mobile-debug` oraz `build-info.json` jako artefakt z okresem przechowywania 14 dni.

Debug APK ma identyfikator aplikacji `org.daitor.syntax.debug`. Wersje debug nie zastępują automatycznie wydania produkcyjnego `org.daitor.syntax`.

## Docelowy obieg

1. SYNTAX zapisuje lokalną pracę i jej wersję.
2. Zmiana trafia na gałąź roboczą lub PR.
3. GitHub Actions wykonuje testy, buduje APK i publikuje metadane kompilacji.
4. SYNTAX odczytuje manifest kanału aktualizacji i porównuje `versionCode`, gałąź oraz SHA.
5. Użytkownik wybiera pobranie artefaktu / wydania.
6. Aplikacja weryfikuje sumę SHA-256 i zgodność identyfikatora pakietu oraz podpisu.
7. Android otwiera instalator systemowy; użytkownik zatwierdza instalację.
8. Po aktualizacji SYNTAX zapisuje zainstalowany SHA i pokazuje stan synchronizacji.

## Kanały

- **Preview** — kompilacje z gałęzi i PR; krótkotrwałe artefakty Actions, do testów.
- **Stable** — podpisane wydania z tagów; zalecany kanał do instalacji na co dzień.
- **Rollback** — poprzednie wydanie pozostaje dostępne; aktualizacja nie usuwa danych użytkownika.

## Ważne ograniczenia i bezpieczeństwo

- GitHub Actions artifact nie jest sam w sobie stabilnym kanałem OTA. Artefakty są czasowe i pobranie z prywatnego repozytorium wymaga autoryzacji.
- Do automatycznego sprawdzania aktualizacji potrzebny będzie jawny manifest dostępny pod stabilnym adresem (np. GitHub Releases lub własny endpoint).
- Android nie pozwala aplikacji po cichu instalować APK z pominięciem systemowych zabezpieczeń. Możemy pobrać plik automatycznie, ale instalację zatwierdza użytkownik, chyba że urządzenie jest zarządzane jako enterprise/device owner.
- Aktualizacje muszą zachować ten sam applicationId i certyfikat podpisujący. Debug i release mają osobne identyfikatory/podpisy.
- Nie przechowujemy tokenów GitHub ani kluczy podpisujących w repozytorium lub APK. Podpisywanie release odbywa się w CI z sekretów repozytorium lub dedykowanego bezpiecznego magazynu.
- Przed instalacją weryfikujemy SHA-256, podpis APK, wersję i kanał. Nie instalujemy artefaktu z nieznanego PR automatycznie.
- Nie wolno nadpisywać lokalnej bazy danych aplikacji podczas aktualizacji. Migracje Room/SQLite muszą być wersjonowane i testowane.

## Kolejne etapy implementacji

A. Wygenerować manifest JSON z adresem pobrania, SHA-256, versionCode/versionName, commit SHA, kanałem, minimalną obsługiwaną wersją i podpisem wydania.

B. Dodać w Androidzie moduł UpdateManager: sprawdzanie manifestu, porównanie wersji, pobieranie przez DownloadManager, postęp, wznowienie, weryfikacja SHA-256 i przekazanie pliku do PackageInstaller / systemowego instalatora.

C. Dodać stabilny kanał Releases oraz podpisywanie release. Preview z PR pozostaje ręcznym testowym artefaktem.

D. Dodać panel w SYNTAX: wersja lokalna, wersja zdalna, commit, testy, rozmiar, data, postęp pobierania, historia wydań i przycisk instalacji.

E. Dopiero po testach urządzeniowych włączyć opcjonalne automatyczne sprawdzanie w tle. Pobieranie i instalacja pozostają kontrolowane przez użytkownika.

## Kryteria akceptacji

- każda zmiana na gałęzi uruchamia pipeline;
- nieudane testy blokują publikację APK;
- manifest odpowiada dokładnie temu APK i commitowi;
- pobrany plik przechodzi weryfikację SHA-256 i podpisu;
- aktualizacja zachowuje dane użytkownika;
- użytkownik widzi różnicę między preview a stable;
- brak cichej instalacji i brak sekretów w kliencie.
