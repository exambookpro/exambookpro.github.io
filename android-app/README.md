# ExamBook Pro Android

Android WebView app shell for the existing ExamBook Pro online platform.

- App ID: `com.exambookpro.app`
- Start URL: https://exambookpro.github.io/
- Mode: online only; pages are not cached for offline use
- Minimum Android: 7.0 (API 24)
- Target SDK: 35
- Existing website and test content remain untouched by this app-only branch.

## Build

Open the `android-app` folder in Android Studio, install Android SDK platform 35 and JDK 17, then build with `gradle assembleDebug`.

The debug APK is generated at `app/build/outputs/apk/debug/app-debug.apk`.

## Current scope

This first milestone wraps the existing responsive website in an Android app shell. Login, tests, bilingual content, timer, and result handling continue to use the existing website and its configured backend. A signed release APK/AAB and physical-device testing are still required before Play Store release.
