# COSMIC SUPEREGO ENGINE 0.1.0

Status: implementacja bazowa / eksperymentalna  
Konfiguracja zatwierdzona: HYBRID geometry · ALL dual corpus · CORRECTED tarot  
Platforma docelowa: SYNTAX Mobile (Android WebView, JavaScript core)

## 1. Cel i granice

Moduł jest warstwą porównawczo-symboliczną i matematyczno-geometryczną. Łączy niezależne korpusy wiedzy przez jawne relacje, projekcje i różnice Δ. Nie stwierdza, że symbole, planety, czakry, sefiroty ani helisy są fizycznie równoważne. Nie przypisuje skuteczności nadnaturalnej inwokacjom.

## 2. Zatwierdzona konfiguracja

- HYBRID: 13 kotwic geometrii (3 drogi kosmiczne + 10 sefirot), 7 nakładek planetarnych.
- ALL: dwa przenikające się sześciany, dwie przeciwbieżne helisy i centralna oś odniesienia.
- CORRECTED: jedna jawnie wybrana baza korespondencji tarotowych w stylu Golden Dawn, z zachowaniem wariantów jako audytowalnych nadpisań. „Skorygowany” oznacza spójny profil roboczy SYNTAX, a nie uniwersalną korektę historyczną.

## 3. Warstwy

1. Mesopotamian: Anu (60), Enlil (50), Enki/Ea (40), trzy drogi nieba. Liczby i drogi przechowuje się jako historyczne twierdzenia wymagające źródeł dla każdego rekordu.
2. Planetary: Saturn, Jowisz, Mars, Słońce, Wenus, Merkury, Księżyc; korespondencje do Binah–Yesod w wybranym hermetycznym profilu. Nie jest to tabela uniwersalnej kabały żydowskiej.
3. Qabalah: dziesięć sefirot i 22 ścieżki; warianty źródłowe pozostają osobnymi rekordami.
4. Tarot: baseline Golden Dawn-style; osobne warianty Marseille, RWS i Thoth muszą otrzymać identyfikatory źródeł i nie mogą po cichu zastępować baseline.
5. Chakra/helix: mapy czakr są wersjonowane per tradycja; geometria helisy jest abstrakcyjną wizualizacją, nie kanałem anatomicznym.
6. Dual corpus: SOLAR/ACTIVE i LUNAR/RECEPTIVE są nazwami funkcjonalnych perspektyw, nie twierdzeniami o płci, moralności ani fizycznej energii.
7. Invocation: autorskie teksty kontemplacyjne, z oznaczeniem autorstwa i wersji.

## 4. Geometria

- 13 kotwic: ROAD_ANU, ROAD_ENLIL, ROAD_ENKI oraz SEPHIRA_KETER … SEPHIRA_MALKUTH.
- Dwa sześciany: każdy ma 8 wierzchołków; drugi otrzyma obrót w warstwie renderera.
- Dwie helisy: parametry radius, pitch, turns, samples, phase i direction.
- Oś centralna: wektor odniesienia; nie jest opisywana jako fizyczny kanał energii.
- Parametry geometryczne są jawne i deterministyczne. Renderer może później dodać węzły, krawędzie, przezroczystość i projekcję Δ.

## 5. Silnik Δ

Dla wektorów o jednakowym wymiarze:
`delta[i] = active[i] - receptive[i]`
`norm = sqrt(sum(delta[i]^2))`

Wynik opisuje wyłącznie różnicę w zadanej przestrzeni i skali. Moduł nie interpretuje automatycznie różnicy jako konfliktu, choroby, niedostatku lub przewagi. Normalizacja i wagi pozostają odroczone do kalibracji domenowej.

## 6. Tarot CORRECTED

Profil bazowy jest konwencją hermetyczną z przypisaniami 22 wielkich arkanów do liter i planet/znaków/żywiołów. Warianty i wyjątki (np. korekta Heh/Tzaddi w systemie Crowleya) przechowuje się w rejestrze nadpisań:
- baseline,
- proposed,
- source_id,
- reason,
- review_status,
- provenance.

Nie istnieje jedna bezsporna „poprawna” tabela dla wszystkich talii i szkół. Interfejs musi zawsze pokazywać profil oraz źródło.

## 7. Kontrakt API

`window.SyntaxCosmicSuperego`:
- `getManifest()`
- `createHybridGeometry(options)`
- `cubeVertices(size, center)`
- `helixPoints(options)`
- `compareCorpora(active, receptive)`
- `tarotBaseline()`
- `auditTarotOverride(cardId, override)`
- `invocation(triad, tone)`

Rdzeń jest bezstanowy. Trwałość danych należy do istniejącej warstwy SYNTAX; nie zapisuje samodzielnie localStorage ani nie zmienia schematów bazy.

## 8. Kontrakt danych docelowych

Każdy rekord korpusu powinien zawierać: `id`, `corpus_id`, `tradition_id`, `claim`, `epistemic_status`, `source_ids[]`, `version`, `review_status`. Korespondencja między dwoma rekordami jest odrębną krawędzią z typem relacji, zakresem twierdzenia i pochodzeniem.

Statusy epistemiczne: FACT, MATHEMATICAL_DEFINITION, HISTORICAL_DESCRIPTION, TRADITIONAL_CLAIM, HYPOTHESIS, INTERPRETATION, ANALOGY, UNVERIFIED, UNKNOWN. UNKNOWN nie jest równe zero ani neutralności.

## 9. Bezpieczeństwo i prywatność

- Brak sieci i zewnętrznych usług w rdzeniu.
- Brak automatycznego uruchamiania inwokacji; tekst jest wyświetlany wyłącznie na żądanie.
- Brak twierdzeń medycznych, anatomicznych lub fizycznych o czakrach/helisach.
- Brak ukrytego śledzenia lub wysyłania danych.
- Dane użytkownika nie są migrowane ani usuwane przez ten moduł.

## 10. Etapy wdrożenia

A. Zaimplementowany rdzeń matematyczny i kontrakt API.  
B. Testy Node dla geometrii, liczby kotwic, korpusów Δ i audytu tarota.  
C. Następny etap: źródłowy seed danych, widok UI, wizualizacja 3D/2D i adapter do istniejącego stanu aplikacji.  
D. Dopiero po testach integracyjnych: persystencja i synchronizacja.
