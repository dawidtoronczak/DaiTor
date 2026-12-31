# DAO Interactive Atlas 0.1

## Cel
Pierwsza działająca warstwa interfejsu DAO w aplikacji WebView. Zawiera eksplorator węzłów wiedzy, filtr dziedzin i statusów epistemicznych, widok relacji, ścieżki badawcze, protokół Wu Wei oraz atlas energii i materiałów.

## Interakcje
- Globalny przycisk DAO otwiera trzy widoki: ATLAS, WU WEI i ENERGY.
- W ATLAS użytkownik wyszukuje rekordy, filtruje po dziedzinie i statusie, otwiera szczegóły węzła i przechodzi po jawnych relacjach.
- WU WEI pozwala przechodzić pomiędzy czterema etapami: OBSERVE, FLOW, BALANCE, EVOLVE.
- ENERGY udostępnia wyszukiwalne karty technologii, zasady działania, zalety, ograniczenia, elementy ogniwa i cykl życia.
- Wszystkie widoki korzystają z lokalnych plików JSON; brak połączenia z zewnętrznym modelem AI.

## Granice
To lokalny eksplorator danych, nie kompletna grafowa baza danych ani wizualizacja astronomiczna 3D. Dane energii mają status seed badawczy i wymagają przypisania aktualnych źródeł oraz parametrów liczbowych. Interfejs nie zapisuje nowych rekordów i nie zmienia mechanizmu trwałości aplikacji.

## Wu Wei
Wu Wei jest użyte jako współczesna metafora projektowa. Nie należy traktować tego protokołu jako dosłownego opisu taoistycznej doktryny ani przypisywać mu starożytnej genealogii oprogramowania.

## Energy & Materials
Warstwy: technologie magazynowania → architektura ogniwa → materiały → BMS → integracja pakietu → eksploatacja → ponowne użycie i recykling. Status dojrzałości jest opisowy, zależny od konkretnej chemii, producenta i rynku; nie jest rankingiem.

## Walidacja
node scripts/test-dao-hermetic-celestial-atlas.mjs
node scripts/test-dao-interactive-atlas.mjs
node scripts/check-webview.mjs
gradle --no-daemon :app:assembleDebug
