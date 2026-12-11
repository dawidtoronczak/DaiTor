# SYNTAX AI CORE 0.1 — architektura i plan wdrożenia

Status: SPECIFICATION / IMPLEMENTATION PLAN  
Data: 2026-12-11  
Repozytorium: `dawidtoronczak/DaiTor`  
Aplikacja: SYNTAX MOBILE (`org.daitor.syntax`)

## 1. Cel

SYNTAX AI CORE jest wewnętrznym środowiskiem rozmowy i pracy z modelem AI. Nie jest kopią aplikacji ChatGPT. Zapewnia własny interfejs rozmowy, historię lokalną, kontrolowany kontekst z danych SYNTAX, warstwę dostawców modeli oraz jawne zatwierdzanie operacji na danych i projektach.

Pierwszy dostawca: OpenAI przez Sign in with ChatGPT (SIWC), jeśli aplikacja i konto użytkownika spełnią aktualne warunki programu. Nie zakładamy, że autoryzacja zapewnia dostęp do historii rozmów ChatGPT — nie zapewnia.

## 2. Zasady nadrzędne

1. Offline-first: interfejs, lokalna historia i istniejące moduły SYNTAX działają bez połączenia z modelem.
2. Prywatność: rozmowy i kontekst pozostają lokalne, dopóki użytkownik nie wyśle ich do dostawcy.
3. Minimalny kontekst: do żądania trafiają tylko jawnie wybrane rekordy lub zakresy danych.
4. Zatwierdzanie: AI nie może samodzielnie usuwać, nadpisywać ani publikować danych. Operacje zapisu wymagają potwierdzenia użytkownika.
5. Rozdzielenie tożsamości: konto ChatGPT, profil SYNTAX i historia rozmów SYNTAX to trzy odrębne rzeczy.
6. Brak sekretów w aplikacji: żadnych kluczy API, client secret ani długowiecznych sekretów w HTML, JavaScript, APK lub repozytorium.
7. Brak pozorowania: bez aktywnego dostawcy UI pokazuje status „AI niepołączone”, a nie generuje udawanych odpowiedzi.
8. Pochodzenie wiedzy: odpowiedzi, cytaty i wnioski zapisywane do Atlasu muszą mieć źródło, datę i status epistemiczny.

## 3. Moduły

### 3.1 CHAT
- lista rozmów i tworzenie nowej rozmowy;
- wiadomości użytkownika i odpowiedzi modelu;
- stany: lokalny szkic, wysyłanie, odpowiedź, przerwane, błąd;
- anulowanie żądania i ponowienie;
- strumieniowanie odpowiedzi, gdy adapter je obsługuje;
- eksport rozmowy do JSON/Markdown;
- oznaczanie fragmentu jako idea, zadanie, rekord Atlasu lub hipoteza.

### 3.2 CONTEXT
Przełączniki zakresu kontekstu dla pojedynczego żądania:
- brak dodatkowego kontekstu;
- wybrane idee i projekty;
- wybrane rekordy CORE ATLAS;
- wybrane węzły i relacje NETU;
- wybrane dane MATH/COSMO;
- jawnie wybrany fragment historii SYNTAX AI.

Domyślnie: minimalny kontekst. HUMAN CORE jest wyłączony z automatycznego kontekstu i wymaga każdorazowego, świadomego wyboru.

### 3.3 MEMORY
Pamięć rozmów SYNTAX jest lokalną pamięcią aplikacji, a nie pamięcią ChatGPT.
- rozmowy i wiadomości;
- podsumowania tworzone na żądanie;
- linki do rekordów SYNTAX;
- tagi i statusy;
- retencja i usuwanie kontrolowane przez użytkownika.

W pierwszej wersji obecny localStorage jest rozwiązaniem przejściowym. Docelowo dane rozmów i tokeny należy przenieść do Room/SQLite oraz bezpiecznego magazynu Android Keystore.

### 3.4 PROVIDER LAYER
Kontrakt dostawcy:
- `providerId`
- `capabilities`
- `connectionState`
- `authorize()`
- `refreshIfNeeded()`
- `send(request)`
- `cancel(requestId)`
- `disconnect()`

Pierwszy adapter: `OpenAIChatGPTPlanProvider` przez SIWC i Responses API, wyłącznie w zakresie udzielonych uprawnień. Dalsi dostawcy mogą być dodani później bez zmiany modelu danych rozmów.

### 3.5 APPROVAL GATE
Każde narzędzie lub operacja zmieniająca dane SYNTAX musi zwrócić propozycję działania. Przykłady:
- utworzenie idei;
- utworzenie projektu lub zadania;
- dodanie węzła/relacji NETU;
- zapis do CORE ATLAS;
- eksport danych.

Użytkownik widzi podgląd zmian i zatwierdza je. Bez zatwierdzenia operacja nie jest wykonywana.

## 4. Sign in with ChatGPT — ścieżka Android OSS

Dokumentacja SIWC dla open-source apps opisuje dynamiczny przepływ rejestracji agenta. Implementację należy traktować jako integrację wymagającą zgodności z aktualnymi dokumentami i warunkami OpenAI; samo publiczne repozytorium nie jest gwarancją akceptacji.

### 4.1 Zasady przepływu
- Przycisk w SYNTAX: „Połącz z ChatGPT” / „Continue with ChatGPT”.
- Otwieranie Chrome Custom Tabs / przeglądarki systemowej. Nigdy nie wykonywać logowania OAuth w WebView.
- Dla otwartego klienta użyć przepływu dynamic_agent_client opisanego w SIWC OSS.
- Przed pierwszym logowaniem utworzyć i trwale zapisać identyfikator hosta `ext_agent_host_id` dla tej instalacji.
- `agent_name_hint` musi konsekwentnie używać rzeczywistej nazwy aplikacji: `SYNTAX MOBILE`.
- Pierwsza rejestracja zwraca właściwy `client_id`; nie wolno zapisywać `dynamic_agent_client` jako identyfikatora klienta użytkownika.
- Zapisać wydany `client_id` osobno dla autoryzowanego konta/workspace i ponownie używać go przy kolejnych logowaniach.
- Uruchomić lokalny listener na loopback `127.0.0.1` przed otwarciem przeglądarki; ścieżka callback zgodna z SIWC OSS, np. `/auth/callback`. Zachować dokładny URI i port dla danego żądania.
- Wygenerować świeże `state`, `nonce` i PKCE verifier dla każdej próby; challenge: SHA-256 S256, base64url bez paddingu.
- Weryfikować `state`, ID token (podpis, issuer, audience, expiry, nonce) i przyznane scopes.
- Wymagane scopes zależą od wybranej funkcji. Dla plan usage dokumentacja OSS wymienia: `openid profile email offline_access resource.invoke chatgpt.tokens.use.direct`. Nie żądać scope'ów, których funkcja nie potrzebuje.
- Zgoda na tożsamość i zgoda na użycie planu to różne uprawnienia. Interfejs ma pokazywać, które zostały przyznane.
- Tokeny przechowywać wyłącznie lokalnie, pod kontrolą użytkownika, szyfrowane z użyciem Android Keystore. Nigdy nie logować tokenów.
- Żądania Responses API wysyłać z tokenem Bearer, `store: false` i strumieniowaniem, zgodnie z kontraktem SIWC OSS.
- Nie wykonywać żądań w tle bez odrębnej, wyraźnej zgody użytkownika.

### 4.2 Android — wymagane elementy
- natywna obsługa otwierania przeglądarki systemowej;
- listener HTTP tylko na `127.0.0.1`, port dynamiczny;
- timeout, zamknięcie listenera po sukcesie/błędzie/anulowaniu;
- obsługa callbacku w Kotlinie, nie w JS/WebView;
- bezpieczny mostek Kotlin–WebView przekazujący tylko stan połączenia i wynik rozmowy, nigdy surowe tokeny do JavaScript;
- odporność na powtórzony callback, błędny state, zły nonce, wygaśnięty kod i odmowę zgody.

Nie wdrażać własnego uproszczonego OAuth. Przed kodowaniem przepływu sprawdzić aktualny kontrakt SIWC OSS i jego ograniczenia preview.

## 5. Model danych — wersja 0.1

`Conversation`
- id, title, createdAt, updatedAt, providerId, status

`Message`
- id, conversationId, role, content, createdAt, status, providerResponseId

`ContextAttachment`
- id, messageId, sourceType, sourceId, snapshot, userApproved, createdAt

`ProviderAccount`
- id, providerId, issuer, subject, clientId, displayName, grantedScopes, connectionState, createdAt, lastUsedAt

`ProviderCredential`
- providerAccountId, encryptedAccessToken, encryptedRefreshToken, expiresAt
- token material is sensitive; never serialize to backup/export by default.

`ActionProposal`
- id, conversationId, actionType, payload, preview, status, approvedAt, resultRef

Każdy rekord ma stabilny identyfikator. Dane kontekstowe wysyłane do modelu powinny być snapshotem konkretnego stanu, a nie niejawnie pobierane z całej bazy.

## 6. Bezpieczeństwo i prywatność
- SIWC tokeny pozostają lokalne i pod kontrolą użytkownika, zgodnie z warunkami SIWC.
- Nie przesyłać HUMAN CORE ani innych prywatnych danych bez świadomego wyboru.
- Nie synchronizować tokenów do GitHub, kopii JSON ani zewnętrznej chmury.
- Backup rozmów nie zawiera tokenów ani PKCE verifier.
- Rozłączenie usuwa lokalne poświadczenia i kończy lokalną sesję; nie usuwa automatycznie lokalnych rozmów.
- Użytkownik może usunąć rozmowę bez odłączania konta oraz odłączyć konto bez usuwania rozmów.
- W UI wyświetlać informację, że treść wysłana do modelu opuszcza urządzenie i jest przetwarzana przez dostawcę zgodnie z jego warunkami.

## 7. Interfejs 0.1
Zakładka AI:
1. status dostawcy: Niepołączony / Połączony / Wymaga ponownej autoryzacji;
2. przycisk „Połącz z ChatGPT”;
3. lista rozmów SYNTAX;
4. pole wiadomości i przycisk wysyłania;
5. selektor kontekstu z domyślnie wyłączonymi źródłami;
6. etykieta dostawcy i zakresu zgody;
7. podgląd propozycji działań i zatwierdzenie.

## 8. Etapy implementacji

### Etap A — specyfikacja i kontrakty
- ten dokument;
- model danych i interfejs provider;
- statusy i reguły prywatności.

### Etap B — lokalny interfejs
- zakładka AI;
- lokalne rozmowy i wiadomości;
- tworzenie, zmiana nazwy, usuwanie, eksport;
- brak udawanych odpowiedzi modelu.

### Etap C — natywny SIWC
- system browser;
- loopback callback;
- PKCE/state/nonce;
- walidacja tokenów;
- bezpieczne przechowywanie;
- jawne stany i błędy.

### Etap D — Responses API
- sprawdzenie uprawnień i modelu;
- request/stream/cancel;
- `store: false`;
- retry i obsługa limitów;
- nie przekraczać przyznanych uprawnień.

### Etap E — kontekst i narzędzia
- jawne załączanie rekordów;
- format kontekstu z identyfikatorami źródeł;
- Approval Gate dla zapisów;
- dopiero potem integracja NETU/Atlas/Project Engine.

### Etap F — trwała baza
- migracja localStorage do Room;
- wersjonowane migracje;
- kopie i odzyskiwanie;
- dwukierunkowa synchronizacja dopiero po zdefiniowaniu konfliktów.

## 9. Kryteria akceptacji 0.1
- Aplikacja uruchamia się i wszystkie dotychczasowe moduły działają.
- Zakładka AI działa offline jako lokalny rejestr rozmów.
- Brak połączenia nie generuje fałszywych odpowiedzi.
- OAuth nie jest otwierany w WebView.
- Niepoprawny state/nonce/callback jest odrzucany.
- Tokeny nie trafiają do logów, JavaScript, repozytorium ani eksportu.
- Użytkownik widzi dokładny zakres kontekstu przed wysłaniem.
- Operacje zapisu wymagają zatwierdzenia.
- Build i testy CI przechodzą.

## 10. Granice i nierozstrzygnięte kwestie
- Dostępność SIWC i ChatGPT plan usage zależy od aktualnych zasad, kwalifikacji aplikacji, konta, workspace i zgody użytkownika.
- SIWC nie daje dostępu do historii rozmów ChatGPT ani do całej pamięci konta.
- Nie zakładamy, że konto Free ma dostęp do plan usage; sprawdzimy to w rzeczywistym przepływie autoryzacji.
- Nie zmieniamy prywatności repozytorium ani licencji bez decyzji właściciela.
- Nie publikujemy release APK ani nie włączamy automatycznych aktualizacji bez osobnego testu i zatwierdzenia.

## 11. Dokumentacja referencyjna
- SIWC Android: https://developers.openai.com/siwc/native-mobile
- SIWC OSS overview: https://developers.openai.com/siwc/token-sharing-open-source
- SIWC OSS sign-in: https://developers.openai.com/siwc/token-sharing-open-source/sign-in
- SIWC quickstart: https://developers.openai.com/siwc/quickstart
- SIWC Terms: https://openai.com/policies/sign-in-with-chatgpt-terms/
- Responses API: https://developers.openai.com/api/docs/guides/migrate-to-responses
