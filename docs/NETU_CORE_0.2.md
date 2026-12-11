# NETU Core 0.2 — specyfikacja operacyjna

Status: rekonstrukcja oparta na wcześniejszych ustaleniach i jawnie oznaczonych rozwinięciach.

## 1. Przestrzeń osi

Wektor stanu ma sześć współrzędnych uporządkowanych:

\[
x=(x_{+X},x_{-X},x_{+Y},x_{-Y},x_{+Z},x_{-Z})^T
\]

Osie: X = wschód/zachód, Y = północ/południe, Z = góra/dół. Przestrzeń bazowa stanów: \(T=\{-1,0,+1\}\).

## 2. Semantyka relacji

- \(+1\): zgodność.
- \(0\): jawna neutralność lub brak rozstrzygnięcia.
- \(-1\): przeciwieństwo lub konflikt.
- \(UNKNOWN\): brak ustalenia albo brak wpisu.

**0 ≠ UNKNOWN.** W macierzy nie wolno zamieniać brakujących danych na zera. Macierz relacji \(A\) ma rozmiar 6×6; jej komórki mogą być ternarne albo UNKNOWN. Przykład konstrukcji przeciwieństw: pary osi przeciwnych (+X/−X, +Y/−Y, +Z/−Z) otrzymują −1, pozostałe wpisy 0, jeśli ich neutralność została jawnie przyjęta.

## 3. Węzeł i relacja

\[
N_i=(ID,T,L,D,P,S)
\]

ID — identyfikator; T — typ; L — warstwa; D — definicja; P — właściwości; S — status wiarygodności.

\[
R_{ij}=(N_i,N_j,\tau,d,w,s)
\]

\(N_i\) — węzeł źródłowy; \(N_j\) — docelowy; \(\tau\) — typ relacji; \(d\) — kierunkowość; \(w\) — waga/siła; \(s\) — status epistemiczny.

## 4. Typy relacji

Podstawowe: STR — strukturalna; GEO — geometryczna; MAT — matematyczna; PHY — fizyczna; SEM — semantyczna.

Rozszerzone: HIS — historyczna; CAU — przyczynowa; ANA — analogiczna; TRN — transformacyjna.

## 5. Operatory

### U — unia / łączenie

Łączy grafy lub zbiory relacji. Wykrywa konflikty identyfikatorów i sprzeczne definicje; konflikt raportuje, a nie rozstrzyga arbitralnie.

### S — symetria / odbicie

Odbija wektor osiowo. Dla odbicia będącego inwolucją:

\[
S^2=I
\]

Konkretna macierz S zależy od wybranej osi/płaszczyzny odbicia.

### T — transformacja podstawy liczbowej

Zmienia zapis liczby między systemami pozycyjnymi, zachowując jej wartość. Transformacja dotyczy reprezentacji, nie zmiany samego obiektu liczbowego.

### C — centralność / równowaga

C jest rodziną obliczeń; każde wywołanie musi wskazać wariant:

- centroid geometryczny: \(c=\frac1n\sum_i x_i\);
- stopień w grafie: \(d_i=\sum_j |a_{ij}|\);
- jądro macierzy: \(\ker(A)=\{x:Ax=0\}\);
- punkt równowagi: \(F(x^*)=0\).

Nie są to miary równoważne; wybór zależy od badanego obiektu.

### P — projekcja 6D → 3D

Dla porządku współrzędnych \((+X,-X,+Y,-Y,+Z,-Z)\):

\[
P=\begin{pmatrix}
1&-1&0&0&0&0\\
0&0&1&-1&0&0\\
0&0&0&0&1&-1
\end{pmatrix},\qquad y=Px
\]

Zatem \(X=x_{+X}-x_{-X}\), \(Y=x_{+Y}-x_{-Y}\), \(Z=x_{+Z}-x_{-Z}\). Projekcja zachowuje różnice par przeciwnych, ale traci wartości każdej strony osobno. Oryginalny wektor 6D musi pozostać zapisany jako źródło.

## 6. Wspólny kontrakt operatorów

Wejście: `OPERATOR(input, parameters, rules, context)`.

Wyjście: `RESULT(output, metadata, validation, provenance, errors)`.

Każde wywołanie zapisuje wersję operatora, parametry, reguły, kontekst, wejściowy identyfikator danych, wynik, walidację, pochodzenie i błędy.

## 7. Nierozstrzygnięte parametry

- normalizacja wyniku \(y=Ax\) dla ternarnej macierzy relacji;
- dozwolone zakresy i jednostki wagi \(w\);
- pełny słownik statusów \(s\);
- polityka rozstrzygania konfliktów U;
- konkretne parametry odbić S.

Nie uzupełniać tych luk bez kolejnego odzyskania źródeł lub jawnej decyzji projektowej.
