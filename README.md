# SYNTAX MOBILE

Pierwsza natywna powłoka Android dla projektu SYNTAX.

## Stan wersji 0.1.0

- Android Activity w Kotlinie.
- Istniejący interfejs SYNTAX LIVE uruchamiany lokalnie w WebView.
- Dane prototypu zapisywane lokalnie przez localStorage.
- Automatyczne budowanie debug APK przez GitHub Actions.

## Wymagania

- JDK 17
- Gradle 8.9
- Android SDK 35
- Android Gradle Plugin 8.7.3
- Kotlin 2.0.21

## Budowanie

```bash
gradle --no-daemon :app:assembleDebug
```

APK: `app/build/outputs/apk/debug/app-debug.apk`

## Ważne ograniczenia wersji 0.1

To jest pierwsza powłoka aplikacji. Interfejs SYNTAX LIVE nadal przechowuje swój prototypowy stan w localStorage WebView. Niezależny moduł PSA ma już lokalną bazę Room/SQLite (schema v2) dla elementów, izotopów, materiałów i relacji: 118 pierwiastków, dziewięć rekordów kontrolnych izotopów, zestaw GAA oraz natywny most tylko do odczytu do widoku PSA. Synchronizacja dwukierunkowa, pełny katalog izotopów z okresami półtrwania i gałęziami rozpadu, synchronizacja, podpisywanie wydania oraz mechanizm aktualizacji pozostają do wdrożenia. Przed instalacją na telefonie należy uzyskać zielony wynik testów i builda w GitHub Actions.

Package ID wydania: `org.daitor.syntax`. Wariant debug ma sufiks `.debug`.
