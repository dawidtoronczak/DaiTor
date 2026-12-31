# DAO Integrated Knowledge Architecture 0.1

Status: pierwszy, odczytywalny rejestr integracyjny; nie jest ukończoną bazą wiedzy ani twierdzeniem o kompletności danych.
Data: 2026-12-31
Repozytorium: dawidtoronczak/DaiTor
Bazowy commit: 4bf770fc1b4a1e6f0cf63937ee73e4755f14dc0f

## 1. Cel

Połączyć wieloletni materiał badawczy i istniejące moduły projektu w jeden model nawigacji, zależności i pochodzenia. DAO nie ma zastępować działających silników ani tworzyć równoległych kopii danych. Ma być warstwą integracyjną: stabilne identyfikatory, rejestr modułów, węzły wiedzy, typowane relacje, ścieżki badawcze i jawny status implementacji.

## 2. Zasada nadrzędna

- Kod, testy i stan gałęzi określają, co jest wdrożone.
- Dokumentacja określa kontrakty i zamiar, nie dowodzi implementacji.
- Otwarte PR-y pozostają propozycjami do czasu ich walidacji i integracji.
- Każdy węzeł wiedzy ma własny status epistemiczny i pochodzenie.
- Analogia nie dowodzi przyczynowości, wspólnego pochodzenia ani równoważności fizycznej.
- Symboliczna korespondencja nie jest prawem fizyki.
- UNKNOWN nie jest zerem, fałszem ani neutralnością.
- Wagi, rankingi i syntetyczne oceny korpusów pozostają wyłączone.

## 3. Stan faktyczny repozytorium na bazowym commicie

### Wdrożone w main
- Android/Kotlin + lokalny WebView.
- Rejestr korpusów i walidator.
- Schemat wiedzy, matematyczna taksonomia i seed.
- Hermetic Knowledge Pack 0.1: PR #17 scalony; cztery szkoły pozostają rozdzielone.
- DAO Node Dynamics 0.1: 12 węzłów, pojedyncze przesunięcie o 5°, pomiary geometrii i testy.
- GitHub Actions: walidacje JavaScript/Node i debug APK.

### Otwarte propozycje, nie utożsamiać z main
- PR #16: Periodic Structure Atlas, 118 pierwiastków, izotopy i Room schema v2.
- PR #15: Cosmic Superego Engine.
- PR #14: Unified Workspace / COSMOS.
- PR #8: balanced ternary codec.
- PR #7: Keter–Stellarium Delta Projection.
- PR #6: Android Stellarium Share Bridge.
- Pozostałe historyczne PR-y wymagają osobnego sprawdzenia aktualnego stanu.

### Ograniczenia bazowej aplikacji
README wskazuje localStorage WebView jako istniejące trwałe przechowywanie prototypu. Room/SQLite, synchronizacja dwukierunkowa, podpisywanie release i mechanizm aktualizacji nie mogą być deklarowane jako wdrożone w main na podstawie samej specyfikacji PR.

## 4. Warstwy domenowe DAO

1. MATHEMATICS & COMPUTATION — liczby, systemy pozycyjne, ternarny, wektory, macierze, analiza, dynamika, teoria informacji.
2. GEOMETRY & TOPOLOGY — pierścienie, węzły, grafy, osie, bryły, projekcje i układy współrzędnych.
3. PHYSICS & COSMOLOGY — pola, cząstki, plazma, termodynamika, grawitacja, kosmologia i ewolucja gwiazd.
4. CHEMISTRY & MATERIALS — 118 pierwiastków, izotopy, konfiguracje elektronowe, rodziny chemiczne, związki i materiały.
5. EARTH & GEOCHEMISTRY — minerały, geochemia, obieg wody i wodoru, wnętrze Ziemi, eony.
6. PLANETARY & CELESTIAL SCIENCE — Słońce, planety, księżyce, pierścienie, pasy małych ciał, efemerydy i współrzędne.
7. LANGUAGES & SEMIOTICS — hebrajski, greka, arabski, łacina, polski, fonetyka, transliteracja i systemy literowo-liczbowe.
8. HISTORY & TRADITIONS — Mezopotamia, Egipt, judaizm, kabała, hermetyzm, tradycje greckie, chińskie, indyjskie i inne.
9. COMPARATIVE MODELS — macierze porównawcze, analogie i hipotezy; bez automatycznego utożsamiania systemów.
10. ENGINEERING & PROJECTS — KERNEL, NETU, DAO, aplikacja, import/eksport, trwałość danych, synchronizacja i narzędzia.

Warstwy domenowe są katalogami. Nie zastępują 12 przekrojowych warstw Blueprint ani siedmiu perspektyw NETU.

## 5. Integracja dotychczasowych wątków badawczych

### A. Wodór — od kosmologii do geochemii
Rozdzielić nukleosyntezę pierwotną, rekombinację, wodór atomowy H, cząsteczkowy H2, jon H+, plazmę, wodór pod wysokim ciśnieniem, wodę i wodór związany w minerałach oraz związkach organicznych. Model stanu musi uwzględniać temperaturę, ciśnienie, gęstość, promieniowanie, skład i czas. Nie zakładać jednego cyklu fazowego, przez który przechodzi cała materia.

### B. Słońce i architektura Układu Słonecznego
Oddzielić cykl magnetyczny Słońca (średnio około 11 lat, pełny cykl polaryzacji około 22 lat), rozbłyski/CME i wiatr słoneczny od miliardowej ewolucji dysku protoplanetarnego. Słońce i planety olbrzymy powstały z tego samego układu macierzystego; Jowisz i Saturn nie są wcześniejszymi cyklami Słońca.

### C. Linia śniegu, Pas Planetoid, Pas Kuipera i Obłok Oorta
Linia śniegu jest zależnym od czasu obszarem kondensacji lodu w dysku, a nie stałą granicą dzisiejszego Pasa Planetoid. Pas Planetoid jest głównie skalisto-metaliczną populacją z obiektami węglowymi i uwodnionymi. Pas Kuipera jest zewnętrznym rezerwuarem ciał lodowo-skalistych. Obłok Oorta to odległy rezerwuar kometarny wiązany z rozpraszaniem planetozymali przez olbrzymy i perturbacjami galaktycznymi, a nie potwierdzony wcześniejszy cykl Słońca.

### D. Pierścienie planetarne, wodór i pola
Rozróżniać: materialny pierścień cząstek; magnetosferę; torus plazmowy/prąd pierścieniowy. W Saturnie wodór głębokiego wnętrza i lód wodny pierścieni są odrębnymi reżimami materii. Przewodzące wnętrze uczestniczy w dynamie; pole magnetyczne oddziałuje z plazmą i naładowanymi cząstkami. Enceladus dostarcza materiału do pierścienia E. Nie twierdzić, że pierścienie tworzą samą przestrzeń fizyczną.

### E. Astronomia i pierścień dwunastu znaków
Zodiak tropikalny jest podziałem długości ekliptycznej na 12 sektorów po 30 stopni. Konstelacje astronomiczne mają nierówne rozmiary i granice; ekliptyka przecina 13 konstelacji, w tym Wężownika. Współrzędne obserwacyjne, układ geocentryczny/heliocentryczny, epoka i czas muszą być jawne.

### F. Materia i chemia
Wspólny atlas powinien obejmować strukturę atomową i jądrową, izotopy, konfiguracje elektronowe, rodziny chemiczne, bloki s/p/d/f, lantanowce/REE, chemię koordynacyjną, grupy funkcyjne, minerały i geochemiczne obiegi Fe-S, Al-Si, Ni-Si, Mg i innych składników. Każda relacja materiałowa wymaga określenia fazy, warunków i źródła.

### G. Historia i systemy symboliczne
Porządek chaldejski, liczby i imiona mezopotamskie, kabała żydowska, kabała hermetyczna, Golden Dawn, Thoth, Thelema, OHM, gematria, izopsefia, abżad, I Ching, Luoshu i Wu Xing pozostają odrębnymi korpusami. Porównania są osobnymi krawędziami, nie automatycznym scaleniem doktryn. Warianty źródłowe i chronologia są częścią danych.

## 6. Kontrakt danych integracyjnych

Plik runtime: app/src/main/assets/syntax/dao-knowledge-registry.json
Silnik: app/src/main/assets/syntax/dao-knowledge-integration.js
Test: scripts/test-dao-knowledge-integration.mjs

Każdy moduł ma stabilne ID, stan implementacji, wersję, punkty wejścia, zależności i notę zakresu. Każdy węzeł wiedzy ma stabilne ID, domenę, status epistemiczny, twierdzenie, zastrzeżenie, źródła/pochodzenie i stan przeglądu źródeł. Każda relacja ma typ, kierunek wynikający z from/to, status epistemiczny, opis i pochodzenie. Ścieżka badawcza wskazuje istniejące węzły i pytania, a nie gotową odpowiedź.

Typy relacji wykorzystują istniejący słownik NETU: STR, GEO, MAT, PHY, SEM, HIS, CAU, ANA, TRN. Relacja analogiczna nie może być automatycznie zamieniana na fizyczną lub przyczynową.

## 7. API odczytu

window.SyntaxDaoKnowledge:
- create(data) — waliduje i tworzy niemutowalny interfejs odczytu;
- load(url?) — pobiera lokalny plik rejestru z zasobów aplikacji;
- listModules(state?) / getModule(id);
- listKnowledgeNodes(domain?) / getKnowledgeNode(id);
- listRelations(type?) / getRelationsFor(nodeId);
- listResearchTracks() / getResearchTrack(id);
- audit() — zwraca liczniki, osierocone zależności i stan kompletności.

Ładowanie rejestru jest lokalne i tylko do odczytu. Nie uruchamia sieci zewnętrznej, nie zapisuje danych użytkownika, nie zmienia localStorage/Room i nie wykonuje migracji.

## 8. Status źródeł

SOURCE_REVIEW_REQUIRED oznacza, że rekord zachowuje zakres dotychczasowego opracowania, ale nie został jeszcze podłączony do zweryfikowanego zestawu źródeł pierwotnych. Odwołanie do wcześniejszej rozmowy dokumentuje pochodzenie decyzji projektowej, nie jest dowodem naukowym. Bibliografia powinna przechowywać wydanie, autora, stronę/rozdział, DOI/URL, datę dostępu i dokładny zakres wspieranego twierdzenia.

## 9. Plan dalszej integracji

1. Zakończyć przegląd PR #16 (PSA/Room v2), #15 (Cosmic Superego) i #14 (Workspace) osobno; sprawdzić konflikty, zależności i migracje.
2. Włączyć warstwę źródeł pierwotnych dla fizyki wodoru, Słońca, dynamiki planet, pierścieni, astronomii i geochemii.
3. Rozwinąć DAO Hydrogen Cycle, Solar System Origin i Planetary Ring & Field jako niezależne, testowane silniki domenowe.
4. Zbudować Celestial Coordinate Engine z prawdziwymi efemerydami i układami odniesienia; nie używać dekoracyjnego COSMOS jako danych astronomicznych.
5. Zintegrować Periodic Structure Atlas po przejściu jego testów i migracji Room.
6. Dopiero po zatwierdzeniu trwałego modelu danych projektować synchronizację dwukierunkową.

## 10. Bramka bezpieczeństwa

Brak zmian package ID, licencji, istniejących danych, schematu Room, kontraktów synchronizacji, sekretów i uprawnień Android. Brak destrukcyjnych migracji. Zmiany w tym etapie są dodatkowymi plikami, lokalnym odczytem rejestru i testami. PR pozostaje oddzielony od main do czasu pełnego CI, kontroli diffu, builda APK i przeglądu.
