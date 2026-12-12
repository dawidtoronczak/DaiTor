# SYNTAX HYBRID 1.0 — architektura i kontrakty

Status: zatwierdzona architektura docelowa; implementacja etapowa.
Data: 2026-12-12
Wariant interfejsu: HYBRID (WebView + natywne moduły Kotlin).
Integracja astronomiczna: Android Share Intent.

## 1. Cel i granice

SYNTAX jest lokalnym środowiskiem badawczym łączącym:
- Stellarium Mobile jako zewnętrzne źródło obserwacji i materiałów;
- SYNTAX Android/Kotlin jako powłokę systemową, odbiór danych i usługi urządzenia;
- SYNTAX WebView jako interfejs laboratorium;
- ChatGPT lub innego dostawcę AI jako zewnętrzną warstwę analityczną;
- KERNEL jako przyszłą warstwę koordynacji, pamięci i wykonania operacji.

Stellarium i ChatGPT nie są zależnościami uruchomieniowymi SYNTAX. Brak publicznego API Stellarium Mobile oznacza, że nie zakładamy automatycznego odczytu jego stanu. Pierwszym kanałem integracji jest jawne udostępnianie treści przez system Android.

## 2. Architektura modułowa

| Moduł | Odpowiedzialność | Technologia / status |
|---|---|---|
| Android Shell | cykl życia aplikacji, intents, uprawnienia i zasoby | Kotlin / istnieje |
| Web Workspace | widoki HOME, MIND, KNOWLEDGE, WORKBENCH, MODELS | HTML/CSS/JS w WebView / istnieje |
| Astro Share Bridge | odbiór ACTION_SEND, bezpieczne kopiowanie obrazu, zdarzenie dla WebView | Kotlin + Android Shares / pierwsza implementacja |
| Astro Normalizer | walidacja i normalizacja czasu, układów współrzędnych, jednostek i katalogów | przyszły moduł |
| KERNEL | orkiestracja modułów, kontrakty, rejestr operacji | częściowa specyfikacja |
| Memory | trwałe rekordy, historia i pochodzenie | localStorage obecnie; Room/SQLite przyszłość |
| Math Engine | wektory, transformacje, ternarność i macierze osiowe | JavaScript częściowy |
| Geometry Engine | sfera niebieska, układy lokalne, geometria 2D/3D | przyszły zakres |
| Knowledge Engine | źródła, korpusy, tradycje i status epistemiczny | rejestry i seed częściowo |
| AI Gateway | adaptery dostawców, zgoda, wejście/wyjście strukturalne | rejestr dostawców; wykonanie zależne od konfiguracji |
| Automation | zadania, pipeline, walidacje i raporty | pipeline/CI częściowo |
| Sync | synchronizacja offline-first i rozwiązywanie konfliktów | niezaimplementowana; wymaga osobnej zgody i kontraktu |

## 3. Zasady zależności

1. Android Shell może wywoływać lokalne usługi Kotlin i dostarczać zdarzenia do WebView.
2. WebView nie otrzymuje ogólnego, uprzywilejowanego mostu JavaScript→Android. Dane zewnętrzne są dostarczane jako zdarzenia o ograniczonym schemacie.
3. Astro Share Bridge nie wywołuje AI ani nie zapisuje automatycznie obserwacji do bazy.
4. Astro Normalizer nie zmienia danych źródłowych; tworzy nową, znormalizowaną reprezentację z opisem transformacji.
5. AI Gateway otrzymuje dane dopiero po świadomej akcji użytkownika i zgodnie z konfiguracją dostawcy.
6. Room/SQLite nie zastępuje localStorage bez eksportu, testów round-trip i migracji z możliwością wycofania.
7. Sync nie może być uruchomiony przed zdefiniowaniem wersjonowania, idempotencji, konfliktów i zasad prywatności.

## 4. Kontrakt wymiany: SYNTAX-ASTRO-SHARE/1.0

Pierwszy adapter Android Share przekazuje do WebView obiekt o postaci:

```json
{
  "schema": "SYNTAX-ASTRO-SHARE/1.0",
  "receivedAt": 1797105600000,
  "mimeType": "text/plain",
  "source": "Android Share",
  "text": "treść udostępniona przez aplikację",
  "imageUrl": "https://appassets.androidplatform.net/shared/<generated-file>"
}
```

Pola:
- schema — wersja kontraktu;
- receivedAt — czas odebrania przez telefon, Unix epoch w milisekundach; nie jest to czas obserwacji;
- mimeType — typ MIME dostarczony przez Androida;
- source — kanał transportu, nie zweryfikowana nazwa aplikacji źródłowej;
- text — opcjonalna treść tekstowa;
- imageUrl — opcjonalny lokalny adres obrazu skopiowanego do prywatnego katalogu aplikacji;
- imageName — wygenerowana nazwa pliku, bez oryginalnej ścieżki;
- imageImportError — komunikat, gdy import obrazu się nie powiedzie.

Wszystkie pola poza schema, receivedAt, mimeType i source są opcjonalne. Nieobecność pola oznacza brak danych, a nie wartość zero lub pusty pomiar.

### Obsługiwane wejście w pierwszej implementacji

- Intent.ACTION_SEND z MIME text/plain;
- Intent.ACTION_SEND z MIME image/*;
- tekst EXTRA_TEXT do 20 000 znaków;
- obraz EXTRA_STREAM do 20 MiB;
- odbiór przy uruchomieniu Activity i przez onNewIntent;
- zdarzenie window: `syntax:share`, detail = obiekt kontraktu.

Nie jest jeszcze obsługiwane ACTION_SEND_MULTIPLE, bezpośrednie API Stellarium, OCR, automatyczne parsowanie współrzędnych ani pobieranie efemeryd.

## 5. Bezpieczeństwo transportu

- Aplikacja nie prosi o szeroki dostęp do pamięci ani lokalizacji.
- Content URI jest odczytywany przez ContentResolver z uprawnieniami przekazanymi w Intent.
- Obrazy są kopiowane do katalogu prywatnego aplikacji; nazwa pliku jest generowana przez UUID.
- Rozmiar pojedynczego importu obrazu jest ograniczony do 20 MiB.
- WebView nie dostaje ustawień allowFileAccess ani allowContentAccess.
- Obrazy są serwowane przez WebViewAssetLoader pod lokalnym originem appassets.
- Tekst jest prezentowany przez textContent, a nie interpretowany jako HTML.
- Odbiór danych nie uruchamia automatycznie zapisu, polecenia ani żądania AI.
- Źródło jest oznaczane jako Android Share; nie wolno twierdzić, że tożsamość aplikacji Stellarium została kryptograficznie potwierdzona.

Ryzyko do kolejnej iteracji: polityka retencji i usuwania zaimportowanych obrazów. Do czasu jej wdrożenia dane pozostają w prywatnym katalogu aplikacji i są usuwane wraz z wyczyszczeniem danych aplikacji.

## 6. Kontrakt danych astronomicznych — planowany SYNTAX-ASTRO/1.0

Kontrakt docelowy obserwacji jest odrębny od transportowego kontraktu Share:

```json
{
  "schema": "SYNTAX-ASTRO/1.0",
  "observationId": "uuid",
  "source": {
    "application": "Stellarium Mobile",
    "transport": "ANDROID_SHARE",
    "sourceVerified": false
  },
  "observedAt": {
    "utc": null,
    "local": null,
    "zoneId": null,
    "timeScale": null
  },
  "observer": {
    "latitudeDeg": null,
    "longitudeDeg": null,
    "altitudeM": null,
    "locationConsent": "NOT_PROVIDED"
  },
  "object": {
    "name": null,
    "catalogIds": []
  },
  "coordinates": {
    "frame": null,
    "epoch": null,
    "raDeg": null,
    "decDeg": null,
    "altDeg": null,
    "azDeg": null
  },
  "constellation": {
    "iauCode": null,
    "label": null,
    "boundaryVersion": null
  },
  "media": [],
  "epistemicStatus": "UNVERIFIED",
  "provenance": []
}
```

To kontrakt planowany, nie wdrożony w Astro Share Bridge. null oznacza brak wartości. Nie wolno zastępować go zerem.

### Reguły astronomiczne

- RA/Dec, Alt/Az i współrzędne horyzontalne muszą mieć jawny układ odniesienia.
- ICRS, współrzędne średnie i pozorne nie mogą być utożsamiane.
- Czas odebrania Intent nie jest czasem obserwacji.
- Czas UTC, lokalny i strefa IANA są przechowywane oddzielnie.
- Współrzędne obserwatora wymagają jawnego źródła i zgody; nie są pobierane automatycznie.
- Granice gwiazdozbiorów wymagają wersji katalogu/źródła.

## 7. Przepływy

### A. Udostępnienie tekstu
1. Użytkownik wybiera Udostępnij w aplikacji źródłowej.
2. Android uruchamia SYNTAX przez ACTION_SEND.
3. Kotlin waliduje akcję, MIME i długość tekstu.
4. Kotlin tworzy kontrakt SYNTAX-ASTRO-SHARE/1.0.
5. Jeśli WebView nie jest gotowy, zdarzenie czeka w pamięci Activity.
6. WebView otrzymuje zdarzenie syntax:share.
7. Użytkownik widzi podgląd i może ręcznie przenieść tekst do globalnego wejścia.
8. Żądanie AI lub zapis wymaga osobnej akcji użytkownika.

### B. Udostępnienie obrazu
1. Android przekazuje content:// URI i grant dostępu.
2. Kotlin odczytuje strumień przez ContentResolver.
3. Plik jest kopiowany do prywatnego katalogu z limitem 20 MiB.
4. WebViewAssetLoader udostępnia plik przez appassets origin.
5. UI prezentuje podgląd; obraz nie jest automatycznie analizowany przez AI.

### C. Przyszła normalizacja
1. Użytkownik potwierdza utworzenie obserwacji.
2. Normalizer rozpoznaje typ danych i jednostki.
3. Braki pozostają null/UNKNOWN.
4. Każda konwersja tworzy osobny rekord transformacji i zachowuje wejście.
5. Użytkownik zatwierdza zapis w Memory.

### D. Przyszła analiza AI
1. SYNTAX tworzy jawny pakiet danych i listę źródeł.
2. Użytkownik wybiera dostawcę i zatwierdza wysłanie.
3. AI zwraca strukturalną analizę, hipotezy i cytowane źródła.
4. Wynik otrzymuje status MODEL/HYPOTHESIS/INTERPRETATION; nie staje się automatycznie faktem.

## 8. Kontrakt analizy AI — planowany

```json
{
  "schema": "SYNTAX-ANALYSIS/1.0",
  "analysisId": "uuid",
  "inputIds": [],
  "provider": null,
  "claims": [],
  "calculations": [],
  "hypotheses": [],
  "sources": [],
  "limitations": [],
  "createdAt": null
}
```

Każde twierdzenie musi mieć status epistemiczny i pochodzenie. AI nie może zmieniać surowej obserwacji.

## 9. Macierz modułów i interfejsów

| Interfejs | Kierunek | Kontrakt | Status |
|---|---|---|---|
| Android Intent → Kotlin | wejście | ACTION_SEND | wdrożony w tej iteracji |
| Kotlin → WebView | zdarzenie | SYNTAX-ASTRO-SHARE/1.0 | wdrożony w tej iteracji |
| WebView → localStorage | zapis roboczy | obecny model 0.1 | istnieje |
| Share → Astro Normalizer | wejście | SYNTAX-ASTRO/1.0 | przyszły |
| Astro → Math/Geometry | wejście | jawne układy i jednostki | przyszły |
| SYNTAX → AI Gateway | wyjście | SYNTAX-ANALYSIS/1.0 | przyszły |
| Memory → Room | migracja | wersjonowana, backup-first | przyszły |
| Memory ↔ Sync | dwukierunkowo | konflikt/idempotencja/revision | niezaimplementowany |

## 10. Kryteria akceptacji Astro Share Bridge

- Android manifest deklaruje ACTION_SEND dla text/plain i image/*.
- Kotlin odbiera Intent zarówno przy tworzeniu Activity, jak i onNewIntent.
- Tekst jest ograniczony długością i prezentowany jako tekst.
- Obraz jest ograniczony do 20 MiB, kopiowany pod losową nazwą do prywatnego katalogu i serwowany przez AssetLoader.
- Zdarzenie jest kolejkowane, dopóki WebView nie zakończy ładowania.
- UI nie wysyła automatycznie danych do AI.
- Test kontraktowy sprawdza manifest, limity, kanał zdarzeń i obsługę UI.
- Android build musi przejść w GitHub Actions przed uznaniem implementacji za zweryfikowaną.

## 11. Ryzyka i ograniczenia

1. Stellarium Mobile może udostępniać różne formaty lub nie udostępniać współrzędnych w Share; to trzeba sprawdzić na urządzeniu.
2. ACTION_SEND_MULTIPLE nie jest częścią pierwszego zakresu.
3. Brak ekstrakcji danych z obrazu (OCR) i brak automatycznego odczytu stanu aplikacji Stellarium.
4. Brak testu manualnego na konkretnym urządzeniu Android.
5. Brak retencji/zarządzania przestrzenią dla importowanych obrazów; wymaga osobnej iteracji.
6. WebView i Kotlin obecnie nie współdzielą trwałej bazy.
7. Test kontraktowy statyczny nie zastępuje testu instrumentacyjnego ani testu na telefonie.

## 12. Kolejność kolejnych iteracji

1. Uruchomić testy CI i Android debug build dla Share Bridge; wykonać test manualny z tekstem i zrzutem ekranu ze Stellarium.
2. Dodać politykę retencji obrazów i ACTION_SEND_MULTIPLE, jeśli potwierdzi się potrzeba.
3. Dodać parser/importer obserwacji SYNTAX-ASTRO/1.0 z walidacją jednostek, epok i układów odniesienia.
4. Dodać bezpieczny eksport kopii localStorage przed zmianą pamięci.
5. Zaprojektować Room/SQLite i synchronizację w osobnych PR-ach, po zatwierdzeniu kontraktów.
