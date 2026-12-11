# SYNTAX Pipeline Engine 0.1

## Przepływ
`fraza → tokenizacja → dopasowanie jawnej reguły → przechwycenie argumentów typowanych → Operator Engine → SIF transformationResult`.

## Reguły demonstracyjne
- `dodaj 7 5`
- `odejmij 9 4`
- `pomnóż 3 4`
- `podziel 9 3`
- `xor prawda fałsz`

Wzorce `:INTEGER`, `:NUMBER`, `:BOOLEAN` są typowanymi polami, nie swobodnym rozumieniem języka. Tokeny muszą pasować do wzorca. Reguły są jawne i wersjonowane.

## Stany
- UNKNOWN: brak reguły.
- AMBIGUOUS: kilka reguł o równym najwyższym priorytecie.
- EXECUTED: operator wykonał się poprawnie.
- BLOCKED: operator odrzucił argumenty lub wykonanie.
Każdy wynik zawiera regułę, operator, argumenty, status walidacji i pochodzenie.

## Ograniczenia
To nie jest jeszcze NLP ani rozumienie znaczenia języka. Silnik nie rozpoznaje synonimów, odmiany, kontekstu ani intencji. Nie mapuje wartości izopseficznych na znaczenia. Korpusy językowe i tradycje będą osobnymi źródłami reguł z cytowanym pochodzeniem. Błędne lub nieznane dane nie są automatycznie interpretowane.
