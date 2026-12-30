# PSA build validation

Run on a machine with JDK 17, Android SDK 35 and Gradle 8.9:

```bash
gradle --no-daemon :app:testDebugUnitTest :app:assembleDebug
```

The CI workflow installs Android platform 35 and build tools 35.0.0, runs the same test/build tasks, and publishes the debug APK as an Actions artifact.

A green CI run is required before the pull request can be considered merge-ready. No APK is considered verified until the artifact is produced successfully.
