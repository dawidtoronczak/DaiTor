# SYNTAX Organization & Topology Engine 0.1

## Cel
Wprowadza wspólny kontrakt organizacji, topologii, korpusów i udziałów ilościowych. Każdy obiekt zachowuje stabilne ID; może mieć wiele umiejscowień katalogowych i członkostw korpusowych bez kopiowania tożsamości.

## Trzy niezależne osie
- **Hierarchia**: poziom organizacji od korpusu do rekordu.
- **Topologia**: typ relacji między węzłami i warstwami.
- **Udział**: jawna miara ilościowa elementu w określonym zakresie.

## Udział procentowy
Procent jest wyliczany, a nie przechowywany jako prawda źródłowa:
`percentage = numerator / denominator * 100`.
Każdy pomiar wymaga `metric_id`, licznika, mianownika, jednostki, zakresu i pochodzenia. Przykładowe miary: `RECORD_COUNT`, `RELATION_COUNT`, `MATRIX_CELLS`, `AREA`, `TIME`. Nie wolno porównywać udziałów o różnych miarach lub zakresach.

Partycja kompletna musi pokrywać 100% wspólnego mianownika. Partycja częściowa może pokrywać mniej. Niepełne dane nie są automatycznie normalizowane.

## Korpusy i topologie
Korpus jest niezależnym kontenerem tradycji lub zbioru źródeł. Topologia opisuje relacje wewnątrz lub między korpusami. Przypisanie do korpusu nie dowodzi równoważności, pochodzenia ani wpływu.

## API
- `validateNode(node)`
- `validateTopology(topology)`
- `validateEdge(edge)`
- `validateShare(measure)`
- `calculateShare(measure)`
- `validatePartition(measures, { complete })`

## Granice 0.1
Silnik waliduje strukturę i arytmetykę udziałów. Nie wyznacza sam hierarchii, ważności tradycji, semantycznego podobieństwa ani prawdziwości relacji. Nie wykonuje jeszcze automatycznej migracji istniejących rekordów.
