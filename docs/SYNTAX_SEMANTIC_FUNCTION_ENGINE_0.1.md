# SYNTAX Semantic Function Engine 0.1

## Cel
Warstwa semantyczna łączy ciąg znaków/słów z jawną regułą, a reguła wybiera funkcję. Silnik nie zgaduje znaczeń i nie utożsamia podobieństwa symboli z równoważnością.

## Przepływ
`tekst → tokenizacja → normalizacja NFC → dopasowanie całego ciągu → selektor reguły → function_id → funkcja → wynik + pochodzenie`

Reguła ma: `id`, `pattern[]`, `function_id`, `priority`, opcjonalne `result`, `epistemic_status`. Dopasowanie jest dokładne. Remis najwyższego priorytetu daje AMBIGUOUS; brak reguły daje UNKNOWN. Nie ma automatycznego domyślania znaczenia.

## Funkcja w funkcji
`F(arguments) → function_id`, a następnie `f_k(tokens, context) → value`. To jawny dispatch funkcji wyższego rzędu. W dalszej wersji selektor może być bramką logiczną lub ternarną, ale wejścia muszą mieć określony typ i dziedzinę.

## Zero i triada
- Balanced ternary: `{-1, 0, +1}` — trzy uporządkowane wartości.
- `i` oznacza jednostkę urojoną w standardowej matematyce zespolonej; zbiór `{-1, i, +1}` nie jest balanced ternary i nie wolno podmieniać nim zera.
- Możliwy model `0 → (jawna wartość 0, opcjonalna operacja)` jest metadanymi semantycznymi, nie nową wartością liczbową. Domyślnie zero nie wykonuje ukrytej operacji. `IDENTITY` można przypisać tylko jawnie.
- `i=f(i)` może być osobną hipotezą o punkcie stałym funkcji; trzeba zdefiniować dziedzinę, przeciwdziedzinę i konkretną funkcję.

## Oko Horusa jako inspiracja, nie dowód
Udział 1/4 może być parametrem projektowym albo symbolem w korpusie historycznym. Nie dowodzi sam przez się, że istnieje czteroargumentowa funkcja ani że 3/4 musi stanowić podmoduł. W SYNTAX takie odwzorowanie otrzymuje status ANALOGY/HYPOTHESIS, źródło, regułę mapowania i test. Warto rozdzielić: 4 argumenty, 4 możliwe gałęzie, wagę 1/4 oraz wynik 3/4 — to różne konstrukcje matematyczne.

## Hierarchia wielkości i organizacji
Nie należy mieszać rozmiaru informacji z hierarchią katalogową. Obowiązują dwa przecinające się porządki:

### A. Skala reprezentacji — od większych jednostek informacji do mniejszych
1. strumień / zbiór danych
2. blok / pakiet
3. słowo maszynowe (np. 64 bity — tylko gdy tak zdefiniowano)
4. bajt (8 bitów)
5. bit
6. stan / symbol elementarny w danym kodowaniu

### B. Hierarchia organizacyjna — od nadrzędnej do podrzędnej
1. nadinstancja / środowisko
2. instancja systemu
3. kompleks systemów
4. system
5. podsystem
6. moduł
7. podmoduł
8. obiekt / encja
9. katalog
10. podkatalog
11. grupa
12. rodzina
13. rekord
14. podrekord / pole
15. wartość atomowa

To nie jest wymuszona ścieżka: katalog może indeksować wiele obiektów, a obiekt może mieć wiele lokalizacji katalogowych. Rekord nie jest automatycznie mniejszy informacyjnie od bitu; to inne wymiary opisu.

## Topologie dotychczas przyjęte w SYNTAX
- TREE, POLYTREE
- DIRECTED_GRAPH, UNDIRECTED_GRAPH, MULTIGRAPH, BIPARTITE_GRAPH
- MATRIX_RELATION, LATTICE / PARTIAL_ORDER
- NETWORK, MULTILAYER_NETWORK, HYPERGRAPH
- GEOMETRIC_COMPLEX, POLYHEDRAL / DUAL_GRAPH
- TEMPORAL_GRAPH
- FLOW / TRANSFORMATION_PIPELINE

Topologia opisuje relacje, nie wielkość obiektu. Każda instancja topologii musi wskazać zbiór wierzchołków, krawędzie/relacje, kierunek, typ relacji, źródło i wersję.

## Katalogosy i ciągi
Greckie katalogowanie traktujemy jako inspirację organizacyjną: uporządkowane spisy, klasy, nazwy, sekwencje i relacje. Nie kopiujemy starożytnej taksonomii bez źródeł. SYNTAX rozdziela:
- zapis symboliczny (glyph/code point),
- jednostkę językową (token, morfem, słowo, fraza),
- strukturę składniową,
- znaczenie/interpretację,
- wartość obliczeniową w nazwanym systemie (np. izopsefia),
- wynik operacji i pochodzenie.

Suma liczbowa symboli nie jest automatycznie znaczeniem słowa. To odrębna projekcja, której reguły muszą być jawne i przypisane do korpusu/tradycji.

## Status implementacji
Silnik 0.1 wykonuje deterministyczne dopasowanie całego ciągu tokenów i wywołuje jawnie wskazaną funkcję. Nie ma jeszcze semantycznego NLP, translacji między językami, izopsefii ani automatycznego wnioskowania.
