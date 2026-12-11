# SYNTAX MOBILE 0.2 — punkt kontrolny i testy

## Cel iteracji
Weryfikacja działającego prototypu NETU Graph i Relation Matrix przed rozpoczęciem silnika czterech macierzy 8×8.

## Co obejmuje wersja
- Dowolna liczba węzłów wiedzy: typ, warstwa, opcjonalna oś, definicja i status poznawczy.
- Relacje kierunkowe lub nieskierowane: STR/GEO/MAT/PHY/SEM/HIS/CAU/ANA/TRN.
- Stan relacji: +1, 0, −1 albo UNKNOWN.
- Wykrywanie wielokrotnych, sprzecznych zapisów jako KONFLIKT w widoku macierzy; brak automatycznego uśredniania.
- Macierz sześciu osi jest odrębnym widokiem, a nie ograniczeniem całego grafu.

## Znane ograniczenia tej iteracji
- Dane nadal są przechowywane w localStorage, nie w Room/SQLite.
- Nie ma jeszcze synchronizacji dwukierunkowej, trwałego dziennika zmian ani rozwiązywania konfliktów między urządzeniami.
- Macierz osi jest generowana z relacji między węzłami oznaczonymi identyfikatorami osi.
- Węzły nie mają jeszcze pełnej edycji; usuwanie jest dostępne.
- Relacje własne (węzeł → ten sam węzeł) są na razie blokowane.
- Build Androida nie jest testem zachowania WebView w czasie działania; dlatego pipeline sprawdza również składnię JavaScript.

## Test ręczny na Androidzie
1. Wykonaj kopię danych w BACKUP → Eksportuj kopię JSON.
2. Otwórz NETU. Dodaj węzły: „Wschód” z osią +X oraz „Zachód” z osią -X.
3. Dodaj relację Wschód → Zachód typu GEO ze stanem -1 i uzasadnieniem „osie przeciwne w modelu”.
4. Odśwież macierz osi. Sprawdź, czy komórka (+X, -X) pokazuje -1, a niepowiązane komórki pokazują UNKNOWN.
5. Dodaj drugą relację między tymi samymi węzłami i typem, ale ze stanem +1. Potwierdź ostrzeżenie o duplikacie i zapisz ją.
6. Odśwież macierz. Sprawdź, czy konflikt jest widoczny jako KONFLIKT, bez uśredniania.
7. Dodaj relację o stanie 0 w innej parze osi. Sprawdź, czy 0 jest widoczne odrębnie od UNKNOWN.
8. Zamknij i ponownie uruchom aplikację. Sprawdź, czy węzły i relacje pozostały.
9. Wyeksportuj kopię JSON. Sprawdź, czy sekcje netuNodes i netuEdges zawierają dane.
10. Usuń testowe rekordy lub przywróć kopię, jeśli chcesz wrócić do poprzedniego stanu.

## Kryteria akceptacji
- [ ] Brak błędów składni JavaScript w GitHub Actions.
- [ ] APK buduje się bez błędów.
- [ ] Węzły i relacje zapisują się oraz odtwarzają po restarcie.
- [ ] UNKNOWN nie jest zamieniane na 0.
- [ ] Sprzeczne relacje nie są automatycznie rozstrzygane.
- [ ] Eksport/import zachowuje nowe kolekcje.
- [ ] Użytkownik potwierdził test na swoim telefonie.

## Bramka przed następną iteracją
Nie wdrażamy jeszcze czterech macierzy 8×8, dopóki ręczny test na Androidzie nie zostanie zakończony. Następna iteracja po akceptacji: model komórek M1–M4, centrum C, pochodzenie każdej komórki i walidacja rozkładu 1,4,10,16,19,16,10,4,1.
