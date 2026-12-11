# SYNTAX Operator Language & Registry 0.1

## Cel
Oddzielić znak operatora od jego tożsamości i semantyki. Ten sam glyph może oznaczać różne operacje; rozstrzyga identyfikator operatora, sygnatura i kontekst, nigdy sam wygląd znaku.

## Kontrakt operatora
`operator_id, version, symbol, arity, input_types, output_type, domain, semantics, preconditions, postconditions, algebraic_laws, gate_selector, epistemic_status, provenance, test_vectors`.

## Wykonanie
`operator_id + typed arguments → signature validation → explicit implementation → result envelope`.
Przeciążenie jest dozwolone tylko przez różne identyfikatory lub jawne, rozłączne sygnatury. Nie ma niejawnej konwersji typów poza bezpiecznym przyjęciem INTEGER jako NUMBER.

## Zakres 0.1
Rejestr obejmuje negację, AND, OR, XOR, dodawanie, odejmowanie, mnożenie, dzielenie, negację addytywną i wyznacznik 2×2. Symbol `−` ma dwa różne identyfikatory dla odejmowania i negacji. To celowy przykład oddzielenia glyph od operatora.

## Granice
Wersja 0.1 nie wykonuje dowolnego kodu z rejestru JSON. Definicje danych są oddzielone od bezpiecznej mapy implementacji w kodzie. Operatory bez implementacji otrzymują NO_EXECUTOR. Dzielenie przez zero zwraca błąd. W kolejnych wersjach dojdą BigInt/Rational, wektory, macierze ogólne, kompozycja funkcji i jawne selektory bramek.
