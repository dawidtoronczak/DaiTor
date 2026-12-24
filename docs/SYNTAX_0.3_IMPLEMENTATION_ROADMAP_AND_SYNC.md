# SYNTAX 0.3 — roadmap implementacyjny i synchronizacja

Status: plan wykonawczy dla gałęzi `feat/syntax-unified-workspace-cosmos-0.3`.
Zasada: rozwój etapowy, bez automatycznego scalania do `main`.

## Kolejność nadrzędna

1. Unified Workspace — interfejs.
2. Knowledge Graph — wspólny model wiedzy.
3. COSMOS DATA — katalogi i źródła astronomiczne.
4. COSMOS MATH — czas, obserwator, układy współrzędnych i efemerydy.
5. Synchronizacja — przekrojowa usługa wdrażana od początku, aktywowana produkcyjnie po ustanowieniu trwałego modelu danych.

Synchronizacja nie jest osobnym etapem na końcu. Każdy etap musi od początku emitować wersjonowane zmiany i zachowywać pochodzenie danych.

## Etap 1 — Unified Workspace

### Zakres
- Jeden ekran główny; obszar COSMOS jest centralnym płótnem.
- Panel warstw z widocznością, kolejnością, przezroczystością i blokowaniem warstw.
- Karty obiektów otwierane kontekstowo po zaznaczeniu elementu na płótnie lub w wynikach wyszukiwania.
- Edytor kontekstowy dla wybranego obiektu; edycja nie może zmieniać danych bez jawnego zatwierdzenia.
- Dolny pasek poleceń; rozpoznawanie poleceń przez lokalny parser i wymienny adapter GPT.
- Historia operacji, cofanie bezpiecznych zmian i podgląd zmian przed zatwierdzeniem.
- Dotychczasowe moduły pozostają dostępne jako narzędzia/inspektory, a nie osobne główne środowiska.

### Kontrakt interakcji
- Odczyt, nawigacja, zoom, wybór warstwy: natychmiast.
- Dodanie/edycja rekordu: podgląd i zatwierdzenie.
- Usuwanie, import, eksport, synchronizacja konfliktów, operacje GitHub i publikacja: wyraźne potwierdzenie.
- Polecenie GPT jest propozycją operacji. Każda operacja przechodzi przez walidator uprawnień i kontrakt danych.
- Klucz dostawcy AI nie może być osadzany w APK. Połączenie z modelem wymaga bezpiecznej bramy/API albo jawnie skonfigurowanego zewnętrznego dostawcy.

### Kryteria zakończenia
- Jeden spójny ekran na telefonie i większym ekranie.
- Panel warstw, karta obiektu i edytor kontekstowy działają na tym samym stanie.
- Polecenia lokalne mają testy; adapter GPT może być wyłączony bez utraty podstawowych funkcji.
- Każda zmiana jest odwracalna lub ma jawny komunikat, dlaczego nie jest.
- Test na fizycznym Androidzie przed akceptacją etapu.

## Etap 2 — Knowledge Graph

### Model
- Node: stabilne ID, typ, nazwy, opis, właściwości, Corpus, status epistemiczny, Source IDs, provenance, revision, schema version.
- Relation: stabilne ID, from/to, typ, kierunek, reguła, status, źródła, provenance, revision.
- Complex: stabilne ID, członkowie (Node, Relation i inne Complex), reguła kompozycji, źródła, status, historia.
- Source: identyfikator bibliograficzny/URL/archiwalny, autor lub instytucja, tytuł, data, wersja, zakres i licencja.
- Rule: jawna definicja reguły, wersja, dziedzina zastosowania, wejścia, wynik, ograniczenia i testy.
- ChangeEvent: niezmienny dziennik operacji z identyfikatorem urządzenia, aktorem, czasem, operacją, base revision i payloadem.

### Zasady epistemiczne
Statusy FACT, HISTORICAL, MATHEMATICAL, TRADITIONAL, HYPOTHESIS i UNVERIFIED są rozróżniane, a nie sprowadzane do jednej skali prawdziwości.
Nie wolno automatycznie utożsamiać elementów różnych korpusów. Korelacja wymaga wskazania reguły i źródeł.

### Kryteria zakończenia
- Walidacja referencji i cykli kompozycji.
- Historia rewizji i możliwość odtworzenia stanu.
- Eksport/import JSON zachowujący ID, relacje, źródła i wersje.
- Testy migracji schematu i integralności grafu.

## Etap 3 — COSMOS DATA

### Warstwa danych
Każdy obiekt astronomiczny otrzymuje wewnętrzny stabilny ID oraz zewnętrzne identyfikatory katalogowe. Nie należy używać nazwy własnej jako klucza głównego.
Typy: gwiazda, układ wielokrotny, obiekt głębokiego nieba, planeta, księżyc, planetoida/kometa, gwiazdozbiór, asteryzm i obiekt pomocniczy.

### Metadane pozycji
- układ odniesienia i jego realizacja;
- epoka/equinox, jeśli mają zastosowanie;
- czas obserwacji i skala czasu;
- jednostki, niepewność i precyzja;
- identyfikator katalogu, wersja zbioru i źródło;
- transformacja lub metoda, jeżeli pozycja jest wynikiem obliczenia.

### Źródła do oceny przed wyborem
Kandydaci do katalogów i efemeryd: ESA Gaia, katalogi Hipparcos/Tycho, CDS/SIMBAD i VizieR, NASA/JPL Solar System Dynamics oraz standardy IAU/SOFA. Przed włączeniem każdego zbioru trzeba sprawdzić aktualną wersję, zakres, licencję, format, kompletność pól i możliwość dystrybucji w aplikacji.
Dane źródłowe pozostają odróżnione od danych przeliczonych i od ręcznych adnotacji użytkownika.

### Kryteria zakończenia
- Importowalny, wersjonowany zestaw danych demonstracyjnych z udokumentowaną licencją.
- Wyszukiwanie po nazwie i identyfikatorze katalogowym.
- Karty obiektów pokazują źródło, epokę, jednostki i niepewność.
- Brak danych nie jest zastępowany wartością zero ani pozornie dokładną pozycją.

## Etap 4 — COSMOS MATH

### Silnik obliczeniowy
- jawne typy układów: ICRS/ICRF, układy równikowe, ekliptyczne, galaktyczne i horyzontalne;
- transformacje z zachowaniem epoki, precesji/nutacji i ruchu własnego, gdy wymagane;
- konwersja UTC/TAI/TT/TDB z tabelami przestępnymi i wersjonowaniem danych czasu;
- pozycja obserwatora: szerokość, długość, wysokość, opcjonalnie dane orientacji i źródło lokalizacji;
- efemerydy planet i ciał Układu Słonecznego z określonym plikiem/wersją modelu;
- propagacja niepewności i jawne jednostki.

### Wynik obliczenia
Każdy wynik zapisuje: identyfikatory wejść, wersje danych, parametry, czas i skalę czasu, obserwatora, układ wejściowy/wyjściowy, wersję algorytmu, wynik, jednostki i niepewność.
Wynik obliczony nie nadpisuje rekordu źródłowego.

### Kryteria zakończenia
- Testy porównawcze z uznanym źródłem/standardem.
- Testy brzegowe czasu, biegunów, południka i zmian epoki.
- Powtarzalność obliczenia z tych samych wejść i wersji.
- Płótno COSMOS renderuje pozycje z silnika, nie dekoracyjne punkty.

## Synchronizacja danych — architektura wspólna

### Model offline-first
- Lokalna baza Room/SQLite jest źródłem prawdy dla pracy offline.
- Każda zmiana tworzy trwały ChangeEvent w tej samej transakcji co zmiana rekordu.
- Outbox przechowuje zdarzenia oczekujące na wysłanie; Inbox rejestruje odebrane zdarzenia i ich identyfikatory.
- Synchronizacja jest idempotentna: ponowne dostarczenie zdarzenia nie tworzy duplikatu.
- Serwer przechowuje historię i wersje; klient może odtworzyć stan z snapshotu i zdarzeń.
- Usuwanie jest reprezentowane jako tombstone, aby urządzenia offline nie przywracały usuniętych rekordów.

### Konflikty
- Nie stosować bezwarunkowego last-write-wins dla treści wiedzy, relacji, źródeł i obliczeń.
- Jeśli dwie zmiany mają tę samą base_revision, zachować obie i utworzyć konflikt.
- Automatycznie scalać wyłącznie pola, dla których istnieje bezpieczna, jawna reguła.
- Rozstrzygnięcie konfliktu zapisuje autora, wybraną wersję, uzasadnienie i zdarzenie rozwiązania.

### Bezpieczeństwo
- Transport przez TLS; uwierzytelnianie i autoryzacja na poziomie użytkownika/projektu.
- Sekrety i klucze API poza APK; tokeny krótkotrwałe i odwoływalne.
- Minimalne uprawnienia, jawne zgody na lokalizację i synchronizację.
- Dziennik audytowy operacji synchronizacji; możliwość eksportu danych użytkownika.
- Kopie zapasowe i test odtwarzania przed migracjami.

### Kolejność wdrożenia synchronizacji
1. Wspólny kontrakt ChangeEvent i wersjonowanie w modelu JS.
2. Testy deterministycznego eksportu/importu i wykrywania konfliktów.
3. Room/SQLite jako lokalny trwały magazyn oraz transakcyjny outbox/inbox.
4. Adapter synchronizacji z wersjonowanym API; początkowo synchronizacja ręczna.
5. Synchronizacja przyrostowa w tle, retry, backoff i widoczny stan.
6. Konflikty w panelu Workspace i testy wielourządzeniowe.

## Bramki jakościowe

Każdy etap kończy się: zmianą na osobnej gałęzi, testami jednostkowymi, testami Android build, przeglądem diffu, aktualizacją dokumentacji i raportem ograniczeń. Nie scalać automatycznie do main. Nie uznawać etapu za ukończony bez wskazanych kryteriów i testu na urządzeniu, gdy dotyczy interfejsu lub zachowania Androida.
