# SYNTAX Hermetic Knowledge Pack 0.1
Status: initial implementation / additive module
Date: 2026-12-30
Depends on: SYNTAX Knowledge Architecture 0.1

## Cel
Wprowadzić osobny, wersjonowany moduł badań nad kabałą hermetyczną i nowoczesnymi szkołami ezoterycznymi. Moduł nie zmienia KERNEL, NETU ani istniejących rekordów wiedzy.

## Zawartość
- Rejestr czterech profili: OHM, Golden Dawn, B.O.T.A. i Thelema.
- Pięć map programów nauki (dwa publiczne szkice OHM oraz ogólne mapy pozostałych szkół).
- Pierwszy zestaw 22 ścieżek/liter/Wielkich Arkanów w wariancie Golden Dawn.
- Rejestr źródeł i praw dostępu.
- Silnik odczytu, porównywania szkół i filtrowania korespondencji.
- Testy integralności źródeł, przypisań i separacji szkół.

## Model epistemiczny
Profile OHM są jawnie oznaczone jako samoopis szkoły. Programy zrekonstruowane z publicznych opisów nie zawierają treści zamkniętych. Golden Dawn, B.O.T.A. i Thelema otrzymują osobne profile; podobieństwo nie oznacza wspólnego pochodzenia ani zgodności wszystkich korespondencji.

## Kontrakt API
- `SyntaxHermeticKnowledge.create(data)`
- `listSchools()`
- `getSchool(schoolId)`
- `getSources(schoolId)`
- `getCurricula(schoolId?)`
- `getCorrespondenceSets(schoolId?)`
- `compareSchools(a, b)`
- `findCorrespondence(schoolId, setId, predicate?)`
- `audit()`

## Ścieżki dalszego rozwoju
1. Rozbudować oddzielne macierze korespondencji OHM, B.O.T.A. i Thelemy na podstawie źródeł dostępnych i przypisanych do konkretnych wydań.
2. Dodać profile tradycyjnej kabały żydowskiej jako odrębny korpus, nie jako wariant Golden Dawn.
3. Dodać 10 sefirot, 4 światy, 7 planet, 12 znaków i 36 dekanów jako rekordy źródłowo wersjonowane.
4. Zbudować widok porównawczy i ścieżkę dydaktyczną w interfejsie WebView.
5. Rozszerzyć walidator o kontrolę referencji do źródeł i dozwolonych statusów.

## Ograniczenia
To jest pierwszy seed, a nie kompletna encyklopedia ani pełna rekonstrukcja kursów szkół. Nie przypisujemy OHM treści, których publiczne źródła nie ujawniają. Nie wprowadzamy wag ani automatycznego rankingu. Moduł nie uruchamia rytuałów; przechowuje opisy praktyk i kontekst.
