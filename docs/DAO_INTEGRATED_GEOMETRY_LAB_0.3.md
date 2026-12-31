# DAO Integrated Geometry Lab 0.3

## Cel
DAO ma być jednym środowiskiem roboczym, a nie zbiorem formularzy spiętych przyciskiem. Ekran DAO Studio jest przestrzenią nadrzędną: węzły aplikacji u góry, dziedziny i filtry przecięć po lewej, scena i aktywne narzędzie pośrodku, inspektor po prawej, półka narzędzi na dole.

## Nowe warstwy
- **DAO Geometry Lab** — niezależny silnik geometrii dyskretnej i parametrycznej.
- **DAO AI Gateway adapter** — klient bez sekretów, kierujący żądania do prywatnego serwera użytkownika.
- **Astral ingestion** — jawny parser udostępnionych linków Stellarium Web i prostych pól współrzędnych w tekście.
- **Multi-axis knowledge intersection** — przecięcie domeny, wymiaru, statusu epistemicznego i typu węzła.
- **Unified tool dock** — narzędzia są panelami DAO Studio; nie odsyłają już do starych ekranów formularzowych.

## Geometry Lab — co działa w tej wersji
Silnik dao-geometry-lab.js generuje geometrię na podstawie współrzędnych i topologii, a nie tylko nazwy katalogowej:
- bryły platońskie: czworościan, sześcian, ośmiościan, dwunastościan, dwudziestościan;
- 4D: hipersześcian/tesserakt, 4-simpleks i 4-wymiarowy cross-polytope jako dane silnika;
- konstrukcje Archimedejskie generowane przez obcięcie wierzchołków: truncated tetrahedron, cube, octahedron, dodecahedron, icosahedron;
- konstrukcje przez rectification: cuboctahedron i icosidodecahedron;
- wybrane bryły Catalana wyprowadzane jako duale przez środki ścian rodzica: triakis tetrahedron, rhombic dodecahedron, triakis octahedron, tetrakis hexahedron, rhombic triacontahedron, triakis icosahedron, pentakis dodecahedron;
- parametryczne siatki powierzchni: sfera, torus, butelka Kleina (immersja 3D z samoprzecięciem), wstęga Möbiusa, siodło hiperboliczne, walec, stożek, kolumna;
- dywan Sierpińskiego i istniejące konstrukcje symboliczne pozostają w dotychczasowym rendererze;
- projekcja 4D→3D→2D, obroty w płaszczyznach z osią W, rzuty ortograficzny/perspektywiczny/stereograficzny, obcięcie i macierze 4×4;
- inspekcja V/E/F oraz χ dla wygenerowanych brył 3D.

### Granice i jawne braki
- To nadal renderer SVG 2D dla projekcji przestrzennych, nie pełny renderer GPU/WebGL i nie edytor CAD.
- Nie wszystkie 13 brył Archimedejskich i 13 Catalana mają już poprawne generatory. Niektóre pozycje pozostają w katalogu, ale nie powinny być przedstawiane jako gotowe modele.
- „Stellated 64-star” nie jest jednoznaczną nazwą matematyczną. Wymaga konkretnej definicji komórek, wielościanu bazowego i operacji gwiazdkowania.
- Rodziny Johnsona, złożone polytopy, pełne bryły Archimedejskie/Catalana, dualne siatki i dokładne przekroje wielościanów wymagają kolejnych generatorów.
- Przekrój aktualnie oznacza punkty przecięcia płaszczyzny z krawędziami w modelach obsługiwanych; nie jest jeszcze pełną rekonstrukcją wielokąta przekroju i triangulacją nowej siatki.

## Macierze i operacje
DAOGeometryLab.transform(points, matrix) wykonuje mnożenie macierzy przez współrzędne punktów. Interfejs Macierze udostępnia macierz 4×4 i prezentuje przekształcone współrzędne. Kolejny etap to transformacja sceny (nie tylko podglądu współrzędnych), algebra liniowa, wartości własne, tensor calculus i silnik funkcji.

## Przecięcia osi
Panel boczny filtruje rejestr wiedzy równocześnie przez:
1. domenę,
2. wymiar,
3. status epistemiczny,
4. typ węzła.

Brak pola wymiaru nie jest interpretowany jako 0 ani jako wymiar domyślny. Takie rekordy są pomijane przy aktywnym filtrze wymiaru.

## AI: uczciwy status integracji
dao-ai-gateway.js jest klientem HTTP dla własnego serwera pośredniczącego. Protokół żądania:
~~~json
{
  "protocol": "dao-ai-gateway/1",
  "client": "DAO-Android",
  "messages": [{"role":"user","content":"..."}],
  "context": {
    "activeShape": "cube",
    "geometry": {"vertices":8,"edges":12,"faces":6,"dimension":3,"euler":2}
  }
}
~~~
Serwer ma zwrócić co najmniej obiekt z polem reply; dopuszczalne są też output_text lub choices[0].message.content.
- Endpoint można skonfigurować w panelu AI.
- Klucz dostawcy (np. OpenAI API) ma pozostać wyłącznie w środowisku serwera.
- Adapter nie jest równoznaczny z wdrożonym backendem. Bez prywatnego endpointu rozmowa w DAO nie połączy się z modelem. Konto/subskrypcja ChatGPT nie daje zewnętrznej aplikacji automatycznego dostępu do sesji ChatGPT.
- Potrzebny następny komponent: serwer DAO AI Gateway z uwierzytelnieniem użytkownika, limitami, ochroną przed nadużyciem, logowaniem z minimalizacją danych i wyborem providerów.

## Stellarium — co można uczciwie obsłużyć
Stellarium Mobile nie ma w przywołanej publicznej dokumentacji stabilnego, publicznego formatu eksportu danych obserwacji ani deklarowanego API Android Share. Dlatego nie wolno zakładać, że każdy wybór obiektu w aplikacji mobilnej da się przekazać do DAO jako rekord astronomiczny.
- DAO odbiera Android ACTION_SEND dla tekstu i obrazu.
- Parser rozpoznaje linki stellarium-web.org/skysource/... z parametrami date, lat, lng, elev, fov.
- Parser rozpoznaje część jawnie opisanych pól tekstowych (Object/Name, Date/UTC, RA, Dec, Alt, Az, Latitude, Longitude).
- Każde pole z linku/tekstu pozostaje PARSED_UNVERIFIED; nie jest automatycznie uznawane za pomiar potwierdzony.
- Zrzuty ekranu można zachować jako media, ale DAO nie wyciąga z nich automatycznie astrometrii.
- Następny etap: import plików list obserwacyjnych .sol / .ol i test rzeczywistego payloadu udostępnianego przez zainstalowaną wersję Stellarium Mobile.

## Wymagane dalsze etapy
1. Prawdziwy backend DAO AI Gateway i wybór dostawcy: OpenAI, Wolfram, inne usługi matematyczne.
2. Pełny generator 13+13 brył z poprawnymi wierzchołkami, ścianami, dualnością i kontrolą Eulerowską.
3. Renderer 3D WebGL/Three.js z cieniowaniem, interakcją dotykową, osiami, siatką i animacją.
4. Przekroje jako nowe siatki, triangulacja, przekroje wielu brył i Boolean operations.
5. Silnik symboliczno-algebraiczny: parser funkcji, równania, układy, algebra liniowa, analiza i tensor calculus.
6. Import/eksport astronomiczny z rzeczywistymi payloadami Mobile/Web/Desktop i pełnym układem odniesienia (ICRS/J2000/apparent, UT1/UTC/TT, obserwator, epoka, precesja/nutacja).

## Walidacja
Test scripts/test-dao-geometry-lab.mjs sprawdza generowane bryły, V/E/F/χ, projekcję tesseraktu, macierze, dualne bryły Catalana, parser linków Stellarium i kontrakt klienta AI. Android CI nadal buduje APK debug; dopiero zielony CI na dokładnym HEAD PR może być podstawą do rozważenia merge.
