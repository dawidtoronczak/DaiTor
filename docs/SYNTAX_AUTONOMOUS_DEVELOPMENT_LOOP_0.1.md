# SYNTAX — pętla samodoskonalenia 0.1

Status: aktywna specyfikacja procesu; nie oznacza autonomicznego, nieprzerwanego działania modelu.
Data: 2026-12-11

## Cel

Utrzymywać ciągły, audytowalny proces przekształcania wizji SYNTAX w działający produkt. Każdy postęp ma pozostawiać ślad w repozytorium: kod, test, dokumentację albo jawnie opisany problem.

## Źródło prawdy

- Repozytorium: `dawidtoronczak/DaiTor`
- Główna gałąź: `main`
- Zmiany eksperymentalne: osobne gałęzie i Pull Requesty.
- Dokumentacja w `docs/` opisuje zamierzoną architekturę; kod i testy określają faktyczny stan implementacji.
- Nie wolno przedstawiać koncepcji lub specyfikacji jako funkcji już wdrożonej.

## Pętla rozwoju

1. **Odczyt stanu** — sprawdź README, blueprint, roadmapę, strukturę repozytorium, ostatnie commity, otwarte PR-y i wyniki GitHub Actions.
2. **Porównanie z wizją** — oceń postęp w obszarach: SYNTAX Mobile, KERNEL, pamięć, matematyka dyskretna/ternarna, geometria osiowa, silnik wiedzy, wielojęzyczne systemy zapisu, AI/provider hub i synchronizacja.
3. **Wybór zadania** — wybierz najwyżej 1–3 małe zadania o wysokiej wartości, bez naruszania działających funkcji. Zapisz uzasadnienie i kryterium ukończenia.
4. **Implementacja** — zmiany kodu i dokumentacji w oddzielnej gałęzi; nie zmieniaj kontraktów danych bez migracji i testów.
5. **Walidacja** — uruchom odpowiednie testy Node, walidatory JSON/JS oraz Android build. Nie deklaruj testu jako zaliczonego, jeśli nie ma wyniku.
6. **Przegląd** — sprawdź diff, regresje, bezpieczeństwo, prywatność, licencje i zgodność z architekturą.
7. **Publikacja** — utwórz commit i Pull Request. Nie scalaj automatycznie do `main`; decyzja o scaleniu pozostaje po stronie właściciela projektu.
8. **Raport** — zapisz wykonane zmiany, wyniki testów, artefakty APK, ograniczenia i następne zadania.

## Zasady bezpieczeństwa i jakości

- Nie zapisuj sekretów, tokenów, haseł, kluczy API ani danych osobowych w repozytorium.
- Nie usuwaj danych użytkownika ani nie wykonuj destrukcyjnych migracji bez kopii, testu i jawnej zgody.
- Nie zmieniaj licencji, identyfikatora pakietu, modelu synchronizacji ani publicznych kontraktów bez jawnej decyzji.
- Nie dodawaj fikcyjnych danych naukowych. Rozdzielaj: fakt źródłowy, interpretację tradycji, hipotezę i decyzję projektową.
- W modelu ternarnym zachowuj rozróżnienie `0` i `UNKNOWN`; brak danych nie jest zerem.
- Każda nowa funkcja powinna mieć test lub wyjaśnienie, dlaczego test jest obecnie niemożliwy.
- Nie publikuj APK jako wydania produkcyjnego bez testów na urządzeniu, podpisywania i kontroli wersji.

## Aktualny stan rozpoznany 2026-12-11

- Repozytorium zawiera natywną powłokę Android (Kotlin) i lokalny interfejs WebView.
- Istnieją moduły JavaScript dla katalogu, operatorów, transformacji dyskretnych, semantyki, organizacji, reprezentacji, tłumaczeń i SIF.
- Istnieją dokumenty architektury oraz walidatory/testy Node.
- GitHub Actions ma workflow budujący debug APK i uruchamiający zestaw walidacji.
- README wskazuje, że trwałość danych prototypu opiera się obecnie na localStorage WebView. SQLite/Room, synchronizacja dwukierunkowa i mechanizm aktualizacji nie są potwierdzone jako wdrożone. To pozostaje istotną różnicą względem zatwierdzonej wizji KERNEL 0.1.
- Nie potwierdzono w tej inspekcji, że Android build faktycznie przechodzi; należy sprawdzić wynik workflow.

## Priorytety najbliższego cyklu

1. Zweryfikować najnowszy workflow Android Build i pobrać logi w razie błędu.
2. Porównać `docs/SYNTAX_BLUEPRINT_1.0.md`, `docs/SYNTAX_MATHEMATICS_ARCHITECTURE_0.1.md`, `docs/NETU_CORE_0.2.md` z implementacją.
3. Opracować bezpieczną migrację localStorage → SQLite/Room z eksportem/importem i testami zachowania danych.
4. Zdefiniować kontrakt synchronizacji dwukierunkowej: identyfikatory, wersjonowanie, konflikty, offline-first, audyt.
5. Rozbudować matematyczny rdzeń o testowane operacje ternarne, macierze osiowe 6D i projekcję 6D→3D, zachowując pochodzenie danych.
6. Dodać katalog porządku chaldejskiego i tradycji porównawczych jako warstwę wiedzy z etykietami epistemicznymi, bez utożsamiania analogii z dowodem naukowym.

## Raport cyklu

Każdy cykl kończy się raportem w formacie:
- Data i zakres.
- Commit/PR.
- Pliki zmienione.
- Testy: zaliczone / niezaliczone / niewykonane.
- APK/artefakty: link i identyfikator workflow, jeśli istnieją.
- Ryzyka i ograniczenia.
- Następne 1–3 zadania.

## Ograniczenie automatyzacji

Zaplanowane zadanie ChatGPT może uruchomić się w określonym terminie, ale nie jest to gwarancja ciągłej pracy modelu przez całą noc. GitHub Actions wykonuje automatyczne testy i build po zmianach; nie projektuje samodzielnie nowych funkcji. Każdy autonomiczny cykl musi być ograniczony zakresem, testami i przeglądem.
