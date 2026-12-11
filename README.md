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

To jest pierwsza powłoka aplikacji. Baza danych nadal korzysta z localStorage WebView; Room/SQLite, synchronizacja dwukierunkowa, podpisywanie wydania i mechanizm aktualizacji nie są jeszcze wdrożone. Przed instalacją na telefonie należy wykonać i sprawdzić build w GitHub Actions.

Package ID wydania: `org.daitor.syntax`. Wariant debug ma sufiks `.debug`.
