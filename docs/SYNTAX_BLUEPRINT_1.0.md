# SYNTAX Blueprint 1.0
**Status:** reconstructed working specification · **Version:** 1.0-reconstruction · **Language:** Polish

> Ten dokument odtwarza ustalenia z wcześniejszych rozmów. Rozdziela: (A) ustalenia zapisane w rozmowach, (B) definicje robocze potrzebne do implementacji oraz (C) kwestie nadal nierozstrzygnięte. Nie jest twierdzeniem, że wszystkie opisane modele są prawami fizyki.

## 1. Cel i zasada nadrzędna

SYNTAX jest prywatnym centrum rozwoju, poznania i materializacji idei: systemem organizowania wiedzy, budowania modeli, testowania hipotez i przekształcania wyników w projekty.

Architektura ma być **przenikająca, nie izolowana**. Każdy obiekt może być opisywany w wielu warstwach, a każda warstwa może łączyć się z innymi przez jawne relacje. Wspólny język ma obejmować relacje strukturalne, geometryczne, matematyczne, fizyczne oraz historyczno-semantyczne.

Zasady:
1. Zachowuj pochodzenie każdego twierdzenia, symbolu, wartości i mapowania.
2. Oddzielaj fakt empiryczny, definicję matematyczną, model, hipotezę, interpretację i opis tradycji.
3. Nie utożsamiaj podobieństwa symbolicznego z dowodem wspólnego pochodzenia lub związku fizycznego.
4. Systemy liczbowe są różnymi reprezentacjami struktur, a nie odrębnymi „światami”.
5. Tradycje i korpusy pozostają rozdzielone; porównania zachowują źródło i regułę mapowania.
6. Brakujące definicje oznaczaj jako nieodtworzone, nie uzupełniaj ich po cichu.

## 2. Dwanaście przenikających się warstw SYNTAX

Poniższa kolejność została odzyskana z rozmowy z 10 grudnia 2026 r.

| Nr | Warstwa | Zakres |
|---:|---|---|
| I | **Opisowa i językowa** | Słowa, pojęcia, nazwy, definicje, etymologie, symbole, relacje semantyczne. |
| II | **Symboliczna i historyczna** | Hebrajski, grecki, arabski, łacina; gematria, izosefia, abżad; tradycje i źródła. |
| III | **Matematyczna** | Liczby, systemy pozycyjne, binarność, ternarność, algebra, analiza, teoria liczb. |
| IV | **Geometria i topologia** | Osie, ośmiościan, sześcian, kuboktaedr, pentagram, hipersześciany, helisy i spirale. |
| V | **Relacyjna** | Węzły, macierze, grafy, symetrie, operatory, centrum relacyjne, przejścia między stanami. |
| VI | **Fundamentalnych pól** | Kwarki, leptony, gluony, fotony, bozony, pole Higgsa, Model Standardowy. |
| VII | **Budowy materii** | Hadrony, nukleony, jądra, izotopy, atomy, orbitale, cząsteczki, wiązania. |
| VIII | **Energetyczna i termodynamiczna** | Energia, praca, ciepło, entropia, przemiany i bilanse. |
| IX | **Elektromagnetyczna i materiałowa** | Ładunek, pola i fale elektromagnetyczne, przewodnictwo, właściwości materiałów. |
| X | **Biologiczna** | Życie, komórki, organizmy, procesy i systemy biologiczne. |
| XI | **Planetarna i kosmiczna** | Ziemia, układy planetarne, gwiazdy, galaktyki i kosmologia. |
| XII | **Integracyjna i aplikacyjna** | Łączenie warstw w modele, narzędzia, eksperymenty, projekty i zastosowania. |

Warstwy VI–XI są domenami opisu naukowego. Wpisy do nich muszą wskazywać źródła i poziom pewności; nie należy wypełniać ich analogiami symbolicznymi tak, jakby były wynikami fizyki.

## 3. Warstwa operacyjna MIND i siedem perspektyw NETU

W rozmowach przyjęto siedem perspektyw operacyjnych:
1. PHYSICAL — fizyczna;
2. LOGICAL — logiczna;
3. MENTAL — mentalna / poznawcza;
4. PSYCHIC — psychiczna;
5. SYMBOLIC — symboliczna;
6. SPIRITUAL — duchowa;
7. META — metapoziom / analiza założeń.

Pierwotny spójnik nazwano **MIND / UMYSŁ**. Człowiek jest ujmowany jako pośrednik JA–MY, a w późniejszym rozwinięciu relacji: JA–TY–MY.

Wcześniejszy wynik asystenta proponował zapis MIND = L7 × S3 × O7 = 147 kombinacji, ze skalami MICRO/MESO/MACRO i operacjami PERCEIVE, REMEMBER, INTERPRET, RELATE, INTEGRATE, INTEND, ACT, REFLECT. To jest **propozycja robocza asystenta**, nie potwierdzona jako ostateczna definicja użytkownika. Zachować jako wariant do walidacji, nie jako zatwierdzony standard.

Siedem perspektyw NETU nie jest tym samym co dwanaście warstw ontologiczno-dziedzinowych. Perspektywa jest sposobem analizy obiektu; warstwa określa domenę treści.

## 4. Model relacji i graf wiedzy

Odzyskane kody relacji podstawowych:
- STR
- GEO
- MAT
- PHY
- SEM

Odzyskane kody relacji rozszerzających:
- HIS
- CAU
- ANA
- TRN

Rozwinięcia robocze (do zatwierdzenia w specyfikacji relacji): STR = strukturalna; GEO = geometryczna; MAT = matematyczna; PHY = fizyczna; SEM = semantyczna; HIS = historyczna; CAU = przyczynowa; ANA = analityczna; TRN = transformacyjna.

Baza ma być jednocześnie **hierarchiczna i sieciowa**:
- hierarchia porządkuje domeny, warstwy, korpusy i podkategorie;
- graf przechowuje relacje między dowolnymi węzłami, także z różnych gałęzi;
- każda krawędź ma typ, kierunek (jeśli ma znaczenie), pochodzenie, uzasadnienie i status epistemiczny.

### Minimalny rekord wiedzy

Każdy rekord powinien zawierać co najmniej:
- id, nazwę, definicję/opis;
- wartości i jednostki (jeśli występują);
- wzór / regułę obliczeniową;
- geometrię lub reprezentację;
- relacje do innych rekordów;
- źródło i dokładne miejsce w źródle;
- poziom wiarygodności / status poznawczy;
- zastosowanie;
- warstwę i korpus;
- pochodzenie, wersję, autora/opracowującego i historię zmian.

Status epistemiczny powinien rozróżniać co najmniej: FACT, MATHEMATICAL_DEFINITION, SCIENTIFIC_MODEL, HISTORICAL_DESCRIPTION, TRADITIONAL_CLAIM, HYPOTHESIS, INTERPRETATION, ANALOGY, UNVERIFIED.

## 5. NETU Core — przestrzeń ternarna i osie ośmiościanu

Odzyskane założenia:
- przestrzeń stanów: **T = {−1, 0, +1}**;
- osie ośmiościanu: sześć kierunków ±X, ±Y, ±Z;
- Z: góra/dół;
- X: wschód/zachód;
- Y: północ/południe;
- macierz relacji **A ∈ {−1,0,+1}^{6×6}**;
- transformacja zapisana jako **y = A x**;
- występuje pojęcie centrum relacyjnego.

Konwencja indeksowania do implementacji (jawna, robocza):
1. +X = wschód, −X = zachód;
2. +Y = północ, −Y = południe;
3. +Z = góra, −Z = dół.

Kolejność sześciu indeksów musi być stała w całym systemie; powyższa kolejność jest propozycją implementacyjną, ponieważ sama kolejność tablicy nie została jednoznacznie odzyskana.

**Ważna uwaga matematyczna:** mnożenie macierzy 6×6 o elementach ternarnych przez wektor 6-elementowy z T nie gwarantuje wyniku w T. Wynik może wykraczać poza −1…+1. Potrzebna jest jawna reguła normalizacji/kwantyzacji albo szersza przestrzeń wynikowa. Nie wolno dopisywać jej bez decyzji i testów.

Operatory **U, S, T, C, P** pojawiały się w NETU Core 0.2, lecz ich dokładne definicje nie zostały odzyskane. W tym wydaniu pozostają symbolami z flagą UNRECOVERED; nie przypisujemy im arbitralnych znaczeń.

## 6. Model czterech przestrzeni i piątego centrum

Odzyskane założenie modelu:
- cztery macierze: M₁, M₂, M₃, M₄;
- każda ma rozmiar 8×8;
- każda komórka macierzy źródłowej przyjmuje jedną z wartości −1, 0, +1;
- centrum jest relacyjną sumą czterech macierzy:

**M₁, M₂, M₃, M₄ ∈ {−1,0,+1}^{8×8}**

**C = M₁ + M₂ + M₃ + M₄**

Dla każdej komórki C wynik należy do zbioru {−4,−3,−2,−1,0,+1,+2,+3,+4}, czyli ma dziewięć poziomów. Rozkład liczby kombinacji czterech składników ternarnych dla sumy −4…+4 wynosi:

| Suma | Liczba konfiguracji |
|---:|---:|
| −4 | 1 |
| −3 | 4 |
| −2 | 10 |
| −1 | 16 |
| 0 | 19 |
| +1 | 16 |
| +2 | 10 |
| +3 | 4 |
| +4 | 1 |
| **Razem** | **81 = 3⁴** |

Każda komórka centrum musi zachować nie tylko wynik, lecz także cztery wartości źródłowe i ich pochodzenie. W przeciwnym razie suma jest nieodwracalna i traci informację o konfiguracji wejściowej.

### Rozróżnienie 2⁸ i 2⁹

W rozmowie wskazano przejście/porównanie **2⁸ = 256** oraz **2⁹ = 512**. Są to dwa różne rozmiary przestrzeni binarnych stanów. Nie są tym samym co dziewięć wartości sumy C:
- 2⁸ może opisywać 256 konfiguracji ośmiu bitów;
- 2⁹ może opisywać 512 konfiguracji dziewięciu bitów;
- C ma dziewięć możliwych wartości na komórkę, ale dziewięć poziomów nie oznacza automatycznie 512 stanów.
Mapowanie między tymi przestrzeniami pozostaje do formalnego zdefiniowania. Nie należy utożsamiać 9 poziomów z 2⁹ bez kodowania.

## 7. Tradycje chińskie — oddzielne korpusy, nie jedna macierz

W rozmowie z 10 grudnia 2026 przyjęto połączenie modeli A/B/C, przy czym **centrum ma być relacyjną sumą czterech macierzy 8×8**. W tym samym kontekście wskazano Luoshu, I Ching, Wu Xing i osie ośmiościanu. Trzeba zachować je jako oddzielne tradycje/struktury, które można porównywać przez jawne relacje.

### 7.1 I Ching / Yi Jing
- Korpus zawiera 64 heksagramy.
- Heksagram składa się z sześciu linii; linie yin/yang można formalnie kodować binarnie.
- 2⁶ = 64 wyjaśnia liczbę możliwych układów sześciu linii.
- Osiem trygramów odpowiada 2³ = 8 układom trzech linii.
- Nie wynika z tego automatycznie odwzorowanie I Ching na macierze 8×8 ani na 2⁸/2⁹; regułę mapowania trzeba określić osobno.

### 7.2 Luoshu
- Tradycyjny układ magicznego kwadratu 3×3 z liczbami 1–9, z 5 w centrum.
- W klasycznym kwadracie suma każdego wiersza, kolumny i głównej przekątnej wynosi 15.
- Luoshu jest odrębnym obiektem od czterech macierzy 8×8. Ewentualne odwzorowanie do modelu SYNTAX musi być oznaczone jako autorska transformacja.

### 7.3 Wu Xing
- Pięć faz/przemian: drewno, ogień, ziemia, metal, woda.
- Tradycyjnie opisuje relacje i cykle przemian; nie należy redukować go do pięciu „substancji” ani automatycznie utożsamiać z pięcioma osiami czy pięcioma macierzami.
- Cykle generowania i kontrolowania powinny być zapisane jako odrębne grafy skierowane, z opisem źródła i wariantu tradycji.

### 7.4 Model A/B/C
W odzyskanym skrócie rozmowy występuje „połączenie modeli A/B/C”, ale ich pełne definicje nie zostały zachowane. Pewne jest, że zatwierdzonym wynikiem ma być centrum jako suma czterech macierzy 8×8. Etykiety A/B/C pozostają do odtworzenia; nie przypisujemy im treści.

## 8. Korpusy języka, pisma, liczb i tradycji

Atlas ma mieć osobne, powiązane grafy:
1. języka — formy, znaczenia, etymologie, transliteracje, wymowa;
2. pisma — znaki, warianty graficzne, formy pośrednie/końcowe, kolejność;
3. liczb — wartości literowe, systemy pozycyjne, reguły sumowania;
4. tradycji — teksty, epoki, szkoły, źródła, warianty i konteksty.

Podstawowe rodziny alfabetów i systemów:
- hebrajski (w tym odrębne rekordy dla tradycji hebrajskiej i aramejskiej);
- grecki (izosefia, warianty liter i znaki archaiczne);
- arabski (abżad, warianty historyczne i regionalne);
- łaciński (w tym polska ortografia i fonetyka).

Ważne ustalenia:
- fonetyka i polski język są istotne przy porównywaniu alfabetów;
- transliteracja nie może być utożsamiana z oryginalnym zapisem;
- wartości liczbowe zależą od jawnie wybranej tabeli/odmiany;
- formy liter (małe, wielkie, końcowe, warianty historyczne) należy przechowywać osobno;
- YHWH, YHShWH, Yeshua i Dawid mają być osobnymi rekordami, nie utożsamiać ich;
- podobieństwo wartości gematrycznej/izopseficznej/abżadowej samo w sobie nie dowodzi pokrewieństwa słów.

Meru Project ma być uwzględniony jako zewnętrzny korpus/referencja do porównania tabel literowych; jego dane nie powinny być bezkrytycznie scalane z lokalnym modelem.

## 9. Korpusy tradycji i historii idei

Zachowujemy odrębne korpusy i warianty historyczne, m.in.:
- Qabalah i tradycje sefirotyczne: sefirot, Da’at, 22 ścieżki, cztery światy, Adam Kadmon;
- Hermetic Qabalah, Golden Dawn, Thoth Qabalah, Mathers, Kircher oraz Crowley — jako rozróżnialne warianty historyczne, nie jedna „kanoniczna” tabela;
- porządek chaldejski i historyczne przyporządkowania planetarne;
- egipskie, hermetyczne, aleksandryjskie i ptolemejskie tradycje;
- Sethian, Valentinian, Basilidian, Qumran, Nag Hammadi i Elefantyna;
- wątki buddyjskie, hinduistyczne, sufickie, ismailickie, chińskie i różokrzyżowe;
- I Ching, yin-yang, Wu Xing i Luoshu.

Przykład: porządek chaldejski w typowej kolejności tradycyjnej: Saturn → Jowisz → Mars → Słońce → Wenus → Merkury → Księżyc. To historyczny schemat astrologiczny, nie współczesna kolejność odległości planet od Słońca.

## 10. Matematyka, kodowanie i kryptografia

Podstawy:
- systemy binarne, trójkowe, czwórkowe, dziesiętne, jedenastkowe, szesnastkowe i inne podstawy;
- ternarny zrównoważony z cyframi −1, 0, +1;
- 3³ = 27 stanów dla trzech pozycji, 3⁸ = 6561 dla ośmiu pozycji;
- wektory, macierze, wyznaczniki, normy, transformacje;
- algebra, analiza, teoria liczb i geometria;
- stałe i struktury: π, φ, τ, e, radiany, stała struktury subtelnej, funkcja zeta, liczby Bernoulliego i szeregi;
- kryptografia: rozróżnienie reprezentacji danych, kodowania, haszowania i szyfrowania; GF(2⁸) jako kontekst pola skończonego wykorzystywanego w AES.

Zasada: zapis binarny, ternarny i inne podstawy reprezentują te same obiekty matematyczne, o ile zachowujemy reguły konwersji. Hipoteza o 64-bitowej naturze wszechświata pozostaje hipotezą filozoficzno-fizyczną, nie wynika z istnienia 64-bitowych kodowań.

## 11. Geometria i kosmologia

Odzyskany kierunek rozwoju geometrii:
1. ośmiościan jako podstawowy układ sześciu kierunków;
2. sześcian jako bryła dualna / kolejny poziom relacji;
3. kuboktaedr;
4. dalsze bryły platońskie i archimedesowe;
5. projekcja na sferoidę Ziemi z uwzględnieniem spłaszczenia biegunowego i wybrzuszenia równikowego;
6. lokalne koncentryczne okręgi/horyzonty zdarzeń jako warstwy odniesienia;
7. spirale (złota, Archimedesa, logarytmiczna, Lucasa) dopiero na późniejszym etapie — wcześniej użytkownik zdecydował, by na razie je pominąć.

Każde odwzorowanie geometryczne musi rozróżniać: abstrakcyjną geometrię, model mapowania, dane geodezyjne i interpretację symboliczną. Bryła nie jest sama w sobie dowodem na kształt Ziemi ani kosmosu.

## 12. Model danych i reprezentacji aplikacji

Treść jest niezależna od interfejsu. Interfejs ma renderować te same dane w kilku formach:
- tekst i karty pojęć;
- tabele porównawcze;
- graf węzłów i relacji;
- macierze 6×6 i 8×8;
- wykresy/diagramy transformacji;
- widoki alfabetów, transliteracji i wartości liczbowych;
- geometria 3D/2D;
- osie czasu tradycji i modeli;
- kalkulatory i laboratoria matematyczne.

Minimalny schemat encji:
- KnowledgeNode;
- RelationEdge;
- Source;
- Corpus;
- Layer;
- Representation;
- MatrixModel;
- MatrixCell;
- Transformation;
- Project;
- Task;
- ChangeEvent.

Każdy widok ma być projekcją danych, nie oddzielną kopią treści. Edycja danych powinna aktualizować powiązane reprezentacje bez utraty pochodzenia.

## 13. Status odzyskania

**Odzyskane z wcześniejszych rozmów:** 12 nazw warstw i ich zakresy; 7 perspektyw NETU; MIND jako spójnik; JA–MY i JA–TY–MY; kody relacji; przestrzeń ternarna i osie; A 6×6 oraz y=Ax; cztery macierze 8×8 i ich suma; rozkład 1,4,10,16,19,16,10,4,1; rozróżnienie 2⁸ i 2⁹; odrębne korpusy chińskie; korpusy alfabetów i tradycji; kierunek geometrii.

**Nieodzyskane / wymagające dalszego potwierdzenia:** pełne definicje modeli A/B/C; dokładna semantyka operatorów U,S,T,C,P; kolejność indeksów pierwotnej macierzy A; reguła normalizacji y=Ax; dokładne mapowanie I Ching/Luoshu/Wu Xing na struktury SYNTAX; pełne profile tabel literowych i ich wariantów; pełne definicje wszystkich relacji poza nazwami kodów; źródłowa lista i opis wszystkich 12 warstw poza odzyskanym skrótem rozmowy.

## 14. Reguła dalszego rozwoju

Najpierw formalizujemy model i jego dane, potem dodajemy treść, następnie reprezentacje, a dopiero potem automatyzujemy obliczenia i synchronizację. Każda nowa reguła ma test jednostkowy, źródło lub jawny status hipotezy. Nie nadpisujemy poprzednich modeli: wersjonujemy je i zapisujemy historię zmian.


## 15. NETU Core 0.2 — odtworzone schematy i operatory

Późniejsze odzyskanie rozmowy z 10 grudnia 2026 r. uzupełniło brakujące definicje operatorów. Poniższe definicje pochodzą z wcześniejszego opisu NETU Core 0.2:

### Schemat węzła i relacji
- Węzeł: \(N_i=(ID,T,L,D,P,S)\).
- Relacja: \(R_{ij}=(N_i,N_j,\tau,d,w,s)\).
- Przestrzeń stanów pozostaje ternarna: \(T=\{-1,0,+1\}\).
- Osie: \(+X,-X,+Y,-Y,+Z,-Z\).

Znaczenie skrótów pól ID/T/L/D/P/S oraz \(\tau,d,w,s\) nie zostało w tym odzyskanym fragmencie rozwinięte. Zachowujemy nazwy, nie przypisując im znaczeń na chybił trafił.

### Operatory
| Operator | Nazwa | Funkcja |
|---|---|---|
| U | Unia | Łączy grafy; raportuje duplikaty i konflikty. |
| S | Symetria | Bada odbicia i symetrie oraz zgodność struktury z wybraną symetrią. |
| T | Transformacja | Zmienia reprezentację lub stan według jawnej reguły. |
| C | Centralność | Wyznacza centrum geometryczne, grafowe, macierzowe lub równowagowe. |
| P | Projekcja | Projekcja 6D → 3D z zachowaniem pochodzenia i metadanych o utracie informacji. |

Wspólny kontrakt wywołania:

`OPERATOR(input, parameters, rules, context)`

Wspólny kontrakt wyniku:

`RESULT(output, metadata, validation, provenance, errors)`

### Ważna uwaga projektowa
Operator nie może zwracać wyłącznie przekształconego wyniku. Każde wywołanie zapisuje parametry, reguły, kontekst, walidację, pochodzenie i błędy. Projekcja P ma dodatkowo raportować utratę informacji. Unia U ma raportować konflikty zamiast arbitralnie wybierać jedną wersję.

## 16. Schemat porównawczej macierzy relacji 5×5

W odzyskanym opisie MVP pojawia się macierz porównawcza 5×5. Każda komórka przechowuje:
- typ relacji;
- źródło;
- uzasadnienie;
- poziom pewności.

Macierz jest widokiem porównawczym, nie automatycznym dowodem równoważności porównywanych systemów. Jej osie/etykiety muszą być jawnie wskazane dla każdego konkretnego porównania.

## 17. SYNTAX Mobile 0.2 — odzyskany zakres MVP

W odzyskanym opisie zakres MVP obejmuje:
1. siedem warstw perspektyw: PHY, LOG, MEN, PSY, SYM, SPI, MET;
2. NETU Graph;
3. Relation Matrix;
4. operatory U/S/T/C/P;
5. Lexicon;
6. import/eksport JSON;
7. rekord wiedzy z pochodzeniem i metadanymi.

To zakres funkcjonalny do wdrożenia, a nie deklaracja, że wszystkie te moduły są już zaimplementowane.


## 18. Korekta i doprecyzowanie NETU Core 0.2

Późniejsze odzyskanie wcześniejszej rozmowy doprecyzowało semantykę i operatory. Obowiązuje dokument `docs/NETU_CORE_0.2.md`. Najważniejsza korekta: T oznacza transformację podstawy liczbowej z zachowaniem wartości; S to odbicie osiowe z własnością \(S^2=I\); P ma określoną macierz \(3\times6\), a C jest rodziną miar centrum. Poprzednie, ogólne opisy tych operatorów należy traktować jako nieprecyzyjne i zastąpione niniejszą specyfikacją.

Macierz relacji rozróżnia \(-1\) (przeciwieństwo/konflikt), \(0\) (jawna neutralność), \(+1\) (zgodność) oraz UNKNOWN (brak danych). **Zero nie oznacza braku wpisu.**

Typ ANA oznacza analogiczną, nie analityczną relację.
