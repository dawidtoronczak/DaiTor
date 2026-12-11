# SYNTAX Discrete Transform Core 0.1

## 1. Model stanów
Bit: B={0,1}. Para bitów: B²={00,01,10,11}. Dla n bitów przestrzeń wejść ma 2ⁿ stanów. Nie należy utożsamiać B² z ternarnym zbiorem {-1,0,+1} ani z czterowartościową logiką.

## 2. Bramka dwuargumentowa
Bramka boolowska dwóch wejść i jednego wyjścia jest funkcją f:B²→B. Ponieważ |B²|=4, istnieje 2⁴=16 takich funkcji. Silnik zawiera komplet 16 tabel prawdy, także funkcje stałe i projekcje wejść.

Indeks tabeli: i=2a+b dla wejść (a,b), zatem kolejność wierszy to 00,01,10,11.

## 3. Sterowanie bramką
Selektor binarny wybiera jeden z dwóch wariantów. Selektor trójstanowy {-1,0,+1} wybiera jeden z trzech. Jeden bit nie może bez dodatkowego kodowania wybrać trzech niezależnych wariantów: potrzebny jest trit albo co najmniej dwa bity (z jednym stanem nadmiarowym).

## 4. Kwadrat i symetrie
Cztery stany pary bitów są wierzchołkami kwadratu jednostkowego: (0,0),(0,1),(1,0),(1,1). Grupa symetrii kwadratu D4 ma 8 elementów: identyczność, trzy obroty i cztery odbicia. Silnik przechowuje ich macierze 2x2 oraz przesunięcia afiniczne. Wyznaczniki macierzy liniowej części wynoszą +1 dla obrotów i -1 dla odbić.

To daje konkretny pomost: skończona przestrzeń bitowa może być osadzona jako wierzchołki geometrycznego kwadratu, a jej symetrie opisane macierzami rzeczywistymi. Samo osadzenie nie dowodzi, że ciągła przestrzeń wynika z bitów; określa jedynie reprezentację i działania na punktach.

## 5. Korelacja i parzystość
XOR oblicza różnicę bitów/parzystość: 0 dla bitów równych, 1 dla różnych. To nie jest statystyczna korelacja Pearsona. Korelacja statystyczna wymaga zbioru obserwacji i rozkładu/wariancji.

## 6. Wzrost wymiaru
Dla n bitów przestrzeń ma 2ⁿ wierzchołków hipersześcianu. Dodanie bitu tworzy iloczyn kartezjański Bⁿ×B i podwaja liczbę stanów. W reprezentacji tensorowej przestrzeń wektorowa ma wymiar 2ⁿ, a operatory lokalne można rozszerzać przez iloczyny tensorowe z macierzą jednostkową.

Nie wynika z tego, że każda nowa warstwa jest korelacją dwóch poprzednich. Korelacje wyższego rzędu wymagają osobno zdefiniowanych danych i miary; zależność konstrukcyjna przestrzeni produktu jest czymś innym.

## 7. Dyskretne i ciągłe
Warstwa dyskretna: bity, trity, tablice prawdy, skończone grupy i macierze nad F₂.
Warstwa ciągła: wektory w Rⁿ, macierze rzeczywiste, funkcje, granice i operatory analizy.
Pomost wymaga jawnego odwzorowania (kodowania, osadzenia, interpolacji lub reprezentacji operatorowej), wraz z informacją, które własności są zachowane.

## 8. API 0.1
- encodePair(a,b), decodePair(i)
- evaluateGate(name,a,b), truthTable(name), allGates()
- selectBinary(control,gate0,gate1)
- selectBalancedTernary(control,minus,zero,plus)
- applySquareSymmetry(id,point), squareSymmetries()
- multiply2x2(a,b), determinant2x2(m)
- correlationParity(a,b)

## 9. Ograniczenia
Silnik 0.1 jest demonstratorem formalnym dla dwóch bitów i macierzy 2x2. Nie buduje automatycznie grup symetrii dla dowolnej topologii, nie wyprowadza ciągłości z dyskretności, nie interpretuje symboli językowych i nie ustala historycznych przypisań alfabetów. Takie transformacje będą osobnymi, wersjonowanymi regułami.
