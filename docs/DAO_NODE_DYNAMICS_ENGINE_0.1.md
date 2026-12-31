# DAO_NODE_DYNAMICS_ENGINE 0.1.0

## 1. Cel

Silnik tworzy i mierzy geometryczne konfiguracje węzłów na okręgu. Pierwszy eksperyment referencyjny wykorzystuje 12 równomiernych węzłów i pojedyncze zaburzenie kątowe jednego węzła.

**Zakres 0.1:** geometria statyczna i pomiary odchylenia. Bez mas, sił, energii, tłumienia, momentu pędu, prawa powrotu do równowagi ani fizycznej libracji.

## 2. Parametry eksperymentu

- Liczba węzłów: N = 12.
- Promień: R = 1 (jednostka znormalizowana).
- Faza początkowa: θ₀ = 0.
- Węzeł zaburzany: N01.
- Zaburzenie: δ = +5° = π/36 rad.
- Typ: przesunięcie kątowe przy stałym promieniu.

Wartość 5° jest jawnie przyjętym parametrem testowym, a nie stałą fizyczną ani wynikiem optymalizacji.

## 3. Model matematyczny

Stała pełnego obrotu:

τ = 2π.

Konfiguracja bazowa:

θᵢ = θ₀ + 2πi/N, dla i = 0,…,N−1.

Odstęp referencyjny:

Δθ = 2π/N = π/6 = 30°.

Współrzędne:

xᵢ = R cos θᵢ

yᵢ = R sin θᵢ

Zaburzenie pojedynczego węzła k:

θ'ₖ = (θₖ + δ) mod 2π

θ'ᵢ = θᵢ dla i ≠ k.

Po zaburzeniu węzły są sortowane według kąta, a kolejne odstępy liczone cyklicznie:

gᵢ = (θᵢ₊₁ − θᵢ) mod 2π.

Domknięcie pierścienia:

Σgᵢ = 2π.

Odchylenie RMS odstępów od idealnej konfiguracji:

RMS_g = sqrt((1/N) Σ(gᵢ − 2π/N)²).

Środek geometryczny punktów:

c = (1/N) Σ(xᵢ, yᵢ).

Długość cięciwy sąsiednich węzłów:

dᵢ = sqrt((xᵢ₊₁ − xᵢ)² + (yᵢ₊₁ − yᵢ)²).

Obwód wielokąta wpisanego:

P = Σdᵢ.

## 4. Przewidywane wyniki dla N=12, R=1, δ=5°

Konfiguracja bazowa:
- wszystkie odstępy: 30°;
- RMS odstępów: 0°;
- przesunięcie środka geometrycznego: 0;
- suma odstępów: 360°.

Konfiguracja zaburzona:
- jeden odstęp: 25°;
- jeden odstęp: 35°;
- pozostałe dziesięć odstępów: 30°;
- RMS odstępów: sqrt(50/12)° ≈ 2,041241°;
- błąd domknięcia: 0 (z tolerancją numeryczną);
- przesunięcie węzła po cięciwie: 2R sin(δ/2);
- przesunięcie centroidu: (2R sin(δ/2))/12 = R sin(2,5°)/6 ≈ 0,007269R.

Zmienia się lokalny rozkład odstępów i środek geometryczny. Topologia pierścienia pozostaje zamknięta, o ile węzły nie zderzą się kątowo.

## 5. Kontrakt API

Plik runtime: `app/src/main/assets/syntax/dao-node-dynamics.js`.

Globalny interfejs: `DAONodeDynamics`.

- `createRing({count, radius, phase})`
- `normalizeAngle(angle)`
- `validateRing(ring)`
- `applyAngularPerturbation(ring, {nodeIndex, deltaRadians})`
- `measureRing(ring)`
- `runSingleNodeExperiment({count, radius, nodeIndex, deltaDegrees})`

Operacje są czyste względem wejścia: nie mutują przekazanych pierścieni.

## 6. Interpretacja i granice

Silnik może wykryć deformację geometryczną, nierównomierność odstępów, przesunięcie centroidu i zachowanie domknięcia. Nie może w wersji 0.1 rozstrzygać, czy układ jest dynamicznie stabilny, niestabilny lub libracyjny.

Aby badać stabilność, przyszła wersja musi jawnie określić równanie ruchu, zmienne stanu, warunki początkowe i prawo oddziaływań. Samo geometryczne przesunięcie nie tworzy siły przywracającej.

## 7. Testy

Uruchomienie:

```bash
node scripts/test-dao-node-dynamics.mjs
```

Testy sprawdzają:
1. utworzenie 12 węzłów;
2. równomierny odstęp 30°;
3. centroid konfiguracji bazowej;
4. przesunięcie N01 o 5° bez mutowania wejścia;
5. odstępy 25° i 35°;
6. RMS = sqrt(50/12)°;
7. domknięcie 360°;
8. centroid = sin(2,5°)/6 dla R=1;
9. jawne oznaczenie, że stabilność fizyczna nie jest oceniana;
10. walidację błędnych parametrów.

## 8. Następne etapy

- 0.2: parametryczna interpolacja zaburzenia i seria pomiarów pośrednich (kinematyka geometrii, bez sił).
- 0.3: topologia wielu pierścieni i konfiguracje 2/3/4/6/8/12.
- 0.4: osobny model potencjału/oddziaływań, gdy zostaną jawnie określone założenia fizyczne.
- 0.5: analiza punktów równowagi i stabilności przez linearyzację oraz wartości własne.

Każdy etap zachowuje rozdział między geometrią abstrakcyjną a modelem fizycznym.
