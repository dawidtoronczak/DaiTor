# DAO Spatial Studio & Stellarium Bridge 0.2

## Interfejs
DAO Studio przełącza aplikację w tryb node-first: górny pasek aplikacji, lewy wybór dziedziny i osi, środkowa przestrzeń projekcji, prawa inspekcja parametrów oraz dolna półka narzędzi. Dotychczasowe formularze nie są usuwane z danych ani logiki; przestają być głównym ekranem DAO i pozostają w istniejących modułach legacy/workbench.

## Geometria
Katalog obejmuje pięć brył platońskich, reprezentantów brył archimedejskich i Catalana, rodzinę Johnsona (indeks J1–J92), wielościany gwiazdkowe i złożenia, Sześcian Metatrona, Stellę octangulę, Merkaba, fraktale, topologie, bryły obrotowe i tesserakt. Dane V/E/F oraz charakterystyka Eulera są podawane tylko tam, gdzie mają określone znaczenie. Nie wolno stosować V−E+F=2 do dowolnej powierzchni/kompleksu bez sprawdzenia założeń.

## Operacje
W aktualnej iteracji: obrót modelu, rzut prostokątny i stereograficzny, podstawowe przekroje przecinające krawędzie wielościanu. Część pozycji katalogu jest opisowa i nie ma jeszcze modelu geometrycznego. Węzły topologiczne są oddzielone od fizycznych brył i diagramów symbolicznych.

## Stellarium
Android ACTION_SEND przyjmuje text/plain i image/*. Kotlin kopiuje obrazy do prywatnego katalogu (limit 20 MiB), kolejkuje udostępnienie do gotowości WebView i wysyła zdarzenie syntax:share. Użytkownik może zapisać materiał jako SYNTAX-ASTRO/1.0. Brakujące wartości pozostają null; aplikacja nadawcy jest UNKNOWN, ponieważ sam kanał Android Share nie potwierdza jej tożsamości. To nie jest bezpośrednie API Stellarium.

## ChatGPT
DAO udostępnia węzeł ChatGPT Companion: otwiera oficjalną stronę/aplikację oraz przekazuje przygotowany kontekst przez systemowy arkusz udostępniania Androida — użytkownik wybiera ChatGPT. Nie osadza sesji ChatGPT ani nie używa subskrypcji ChatGPT jako API. Bezpieczna integracja API wymaga osobnego backendu/gateway i przechowywania sekretów poza APK.

## Bezpieczeństwo i granice
- Nie dodano szerokich uprawnień do pamięci ani lokalizacji.
- WebView nie dostaje ogólnego uprzywilejowanego mostu JavaScript–Android.
- Zewnętrzna nawigacja jest ograniczona; ChatGPT otwierany poza WebView.
- Import nie uruchamia automatycznej analizy AI ani nie zapisuje bez akcji użytkownika.
- Dane astronomiczne nie są rekonstruowane z obrazów ani domyślane.
- Dane użytkownika i obecny localStorage nie są migrowane ani nadpisywane.

## Testy
node scripts/test-dao-spatial-studio.mjs
node scripts/test-android-share-bridge.mjs
node scripts/check-webview.mjs
gradle --no-daemon :app:assembleDebug


## Źródła klasyfikacji brył
- Wolfram MathWorld, Archimedean Solid: https://mathworld.wolfram.com/ArchimedeanSolid.html
- Wolfram MathWorld, Catalan Solid: https://mathworld.wolfram.com/CatalanSolid.html
- Stanford Polyhedra: https://xenon.stanford.edu/~hwatheod/polyhedra/polyhedra.html
