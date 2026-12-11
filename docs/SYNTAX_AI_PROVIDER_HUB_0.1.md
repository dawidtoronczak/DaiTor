# SYNTAX AI Provider Hub 0.1

## Kierunek
SYNTAX ma integrować ChatGPT i inne źródła modeli przez jeden neutralny kontrakt dostawcy. Nie jest to agregator, który automatycznie wysyła wszystkie dane do wszystkich modeli. Użytkownik wybiera dostawcę, kontekst i zakres działania.

## Źródła
1. **ChatGPT / Sign in with ChatGPT (SIWC)** — oficjalny przepływ tożsamości i, jeśli konto oraz aplikacja są kwalifikowane i użytkownik udzieli zgody, użycie uprawnień planu. SIWC nie udostępnia historii rozmów ChatGPT. Konto Free nie jest obecnie podstawą do zakładania dostępu do plan usage; sprawdzamy realną kwalifikację w przepływie.
2. **OpenAI API** — osobny interfejs developerski; koszty API są odrębne od planu ChatGPT.
3. **OpenAI-compatible endpoint** — wspólny adapter dla serwerów lokalnych/zdalnych, np. Ollama, llama.cpp server, LocalAI, vLLM, SGLang. Kompatybilność API nie jest dowodem otwartej licencji modelu.
4. **Dalsze adaptery** — Hugging Face Inference Providers, inne hostowane usługi, MCP tools i dostawcy z własnymi API mogą zostać dodani bez zmiany formatu rozmów.

## Podział technologiczny
- Runtime modeli: Ollama / llama.cpp / vLLM / SGLang / LocalAI.
- Orkiestracja i routing: LiteLLM (opcjonalnie, serwer), własny adapter SYNTAX.
- Dokumenty i RAG: LlamaIndex lub Haystack (później, gdy będzie backend).
- Agenci i przepływy: LangGraph lub MCP (dopiero po ustaleniu uprawnień i zatwierdzeń).
- Modele/artefakty: Hugging Face Hub; licencję sprawdzamy dla każdego modelu oddzielnie.
- Obserwowalność: OpenTelemetry / Langfuse / Arize Phoenix — później, z kontrolą danych telemetrycznych.

## Ograniczenia Android
SYNTAX działa na telefonie, ale lokalne uruchamianie dużych modeli nie jest domyślną obietnicą. Telefon może korzystać z lokalnego serwera w tej samej sieci albo małego modelu mobilnego po odrębnych testach pamięci, szybkości, temperatury i baterii. Ollama/vLLM zwykle wymagają hosta lub serwera, nie należy zakładać, że uruchomią się bezpośrednio na tym Androidzie.

## Global Input
Jawny tryb wejścia:
- idea — zapis lokalny do MIND;
- question — lokalny szkic w AI Core; wysłanie dopiero po aktywnym dostawcy i zgodzie;
- search — lokalne wyszukiwanie danych SYNTAX; wyszukiwanie internetowe będzie osobnym, jawnym źródłem;
- command — przekazanie do jawnego Pipeline Engine; nieznana reguła blokuje wykonanie.

Nie stosujemy automatycznej klasyfikacji intencji w wersji 0.1, ponieważ mogłaby błędnie wykonać polecenie lub wysłać prywatny kontekst.

## Bezpieczeństwo
- Global input nie przesyła danych do sieci.
- Nie przechowujemy API keys w localStorage, HTML ani kopii JSON.
- Adres endpointu może być zapisany lokalnie, ale samo zapisanie nie testuje połączenia.
- Tokeny OAuth wymagają natywnego przepływu Kotlin/Custom Tabs i Android Keystore.
- HUMAN CORE pozostaje poza domyślnym kontekstem.
- Każde narzędzie zmieniające dane wymaga podglądu i akceptacji.

## Stan wdrożenia
0.1: globalne wejście, jawne tryby, zapis idei, lokalne wyszukiwanie, szkic pytania, przekazanie polecenia do pipeline, rejestr providerów i zapis endpointów bez sekretów. Brak aktywnego połączenia modelowego, OAuth, Responses API, routingu i testu endpointu.
