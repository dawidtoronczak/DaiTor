# SYNTAX — audyt stanu i rozbieżności

Data audytu: 2026-12-11  
Zakres: dokumentacja architektury, model danych, NETU Core, Android, CI  
Typ: audyt dokumentacyjny; bez zmian w zachowaniu aplikacji

## 1. Stan potwierdzony w repozytorium

- Androidowa powłoka Kotlin uruchamia istniejący interfejs przez WebView.
- Moduły JavaScript i walidatory są objęte workflow GitHub Actions.
- Pipeline wykonuje kontrolę składni WebView, rejestru korpusów, seedów wiedzy, silników matematycznych/relacyjnych oraz buduje debug APK.
- Dokumentacja docelowa opisuje model danych niezależny od interfejsu, graf wiedzy, pochodzenie, status epistemiczny i model offline-first.
- README i QA nadal określają localStorage jako bieżący mechanizm trwałości prototypu; Room/SQLite i synchronizacja dwukierunkowa nie są potwierdzone jako wdrożone.
- Workflow Android Build uruchamia się po pushu i został rozszerzony o harmonogram nocny.

## 2. Rozbieżności dokumentacyjne wymagające rozstrzygnięcia

### D-01. Siedem perspektyw NETU: PSYCHIC czy PSYCHOLOGICAL?

- `docs/SYNTAX_BLUEPRINT_1.0.md` wymienia `PSYCHIC`.
- `docs/SYNTAX_KNOWLEDGE_ARCHITECTURE_0.1.md` wymienia `PSYCHOLOGICAL`.
- To nie są pojęcia tożsame. Nie wolno automatycznie zmieniać jednego na drugie.
- Decyzja wymagana: wskazać kanoniczną nazwę albo jawnie uznać je za dwie różne perspektywy i zmienić liczbę perspektyw.

### D-02. Status operatorów U, S, T, C, P

- `docs/NETU_CORE_0.2.md` zawiera operacyjne definicje operatorów U (unia), S (symetria/odbicie), T (transformacja podstawy), C (rodzina centralności/równowagi), P (projekcja 6D→3D).
- `docs/SYNTAX_BLUEPRINT_1.0.md` opisuje ich definicje jako nieodzyskane i nakazuje pozostawić symbole UNRECOVERED.
- Należy ustalić hierarchię dokumentów: czy NETU Core 0.2 jest późniejszą, zatwierdzoną specyfikacją, czy propozycją roboczą wymagającą akceptacji. Do czasu decyzji implementacja powinna wskazywać wersję kontraktu i nie zakładać, że symbole mają globalne znaczenie.

### D-03. Rozdzielenie modeli macierzy

W dokumentacji występują co najmniej trzy różne struktury, których nie wolno scalać:
1. relacyjna macierz osi NETU 6×6;
2. cztery macierze M1–M4 o wymiarze 8×8 i ich centrum C jako suma;
3. modele chińskie: I Ching (64 heksagramy), Luoshu (3×3) i Wu Xing (grafy cykli).

Każda struktura ma własny indeks, dziedzinę wartości, pochodzenie i reguły transformacji. Mapowanie między nimi wymaga osobnego, wersjonowanego operatora.

### D-04. Model A/B/C

Blueprint wskazuje, że definicje modeli A/B/C nie zostały odzyskane. Potwierdzony jest jedynie zamiar zbudowania centrum z czterech macierzy 8×8. Nazw A/B/C nie należy rozwijać na podstawie domysłu.

### D-05. Kontrakt danych a implementacja

- `docs/SYNTAX_DATA_MODEL_0.1.md` definiuje docelowe encje, UUID, revision, ChangeEvent, provenance i konfliktową synchronizację.
- `README.md` i `docs/SYNTAX_MOBILE_0.2_QA.md` potwierdzają, że prototyp nadal używa localStorage.
- Brakuje potwierdzonej implementacji Room/SQLite, migracji, trwałego dziennika zmian i synchronizacji między urządzeniami.
- Następny etap powinien zacząć się od adaptera repozytorium i eksportu/odtworzenia danych, a dopiero potem przejść do migracji Room.

## 3. Status jakości i testów

- Ostatni wcześniej zakończony workflow na commitcie `86eb2572e151d4e7cbe42f5a92f5c85553358edd` zakończył się sukcesem.
- Workflow uruchomiony po dodaniu harmonogramu nocnego jest osobnym przebiegiem; jego wynik należy sprawdzić w GitHub Actions.
- Testy automatyczne nie zastępują ręcznego testu na fizycznym Androidzie.
- Dokument QA zawiera checklistę ręczną, ale jej wykonanie przez właściciela urządzenia nie jest potwierdzone.

## 4. Zalecana kolejność dalszych prac

1. Rozstrzygnąć D-01 i D-02; zaktualizować jeden kanoniczny kontrakt NETU.
2. Dodać testy kontraktowe dla rozróżnienia `0` i `UNKNOWN`, wymiarów macierzy, porządku osi i projekcji 6D→3D.
3. Przygotować eksport/import JSON z testami zachowania UUID, relacji i provenance.
4. Zaprojektować adapter repozytorium, a następnie migrację localStorage → Room/SQLite z kopią i możliwością wycofania.
5. Dopiero po testach pamięci lokalnej wdrażać synchronizację dwukierunkową i jawne rozwiązywanie konfliktów.
6. Rozwijać korpusy gematrii, izosefii, abżadu i porządku chaldejskiego jako niezależne, wersjonowane źródła, z odróżnieniem danych historycznych od autorskich mapowań.

## 5. Bramka bezpieczeństwa

- Nie scalać eksperymentalnych zmian bez przeglądu.
- Nie wykonywać migracji destrukcyjnych.
- Nie zapisywać sekretów w repozytorium.
- Nie uznawać analogii symbolicznej za dowód matematyczny lub fizyczny.
- Każda nowa funkcja wymaga testu i opisu pochodzenia danych.
- Zmiany w tym audycie są wyłącznie dokumentacyjne i nie deklarują ukończenia funkcji aplikacji.

## 6. Wynik iteracji

- Rezultat: audyt rozbieżności i uporządkowany backlog decyzji.
- Kod aplikacji: bez zmian.
- Testy: nie dotyczy zmian dokumentacyjnych; należy obserwować niezależny workflow Android Build.
- Wymagana decyzja właściciela: D-01 (PSYCHIC/PSYCHOLOGICAL) oraz D-02 (status NETU Core 0.2).
