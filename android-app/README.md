# ExamBook Pro Android

Android WebView app shell for the existing ExamBook Pro online platform.

- App ID: `com.exambookpro.app`
- Start URL: https://exambookpro.github.io/
- Mode: online only; WebView uses no-cache mode and does not offer offline tests
- Minimum Android: 7.0 (API 24)
- Target SDK: 35
- Version: 1.0.0
- Launcher icon: ExamBook Pro blue book mark
- Existing website and test content remain untouched by this app-only branch.

## Build a debug APK without a local laptop

1. Open the repository's [Actions page](https://github.com/exambookpro/exambookpro.github.io/actions/workflows/android-apk.yml).
2. Select **Build ExamBook Pro Android APK**.
3. Choose branch **android-app** in **Run workflow**, then start it.
4. Wait for the workflow to finish successfully.
5. Open the completed run and download the **exambook-pro-debug-apk** artifact.
6. Extract the ZIP and install `app-debug.apk` on the Android phone. If Android asks, allow installation from the browser or file manager used.

The workflow uses JDK 17, Gradle 8.9 and Android SDK platform 35. It also configures Maven mirrors and installs the Android SDK explicitly before compilation. It runs `gradle assembleDebug` and uploads the APK artifact for 14 days.

## Build locally

Open the `android-app` folder in Android Studio, install Android SDK platform 35 and JDK 17, then build with `gradle assembleDebug`.

The debug APK is generated at `app/build/outputs/apk/debug/app-debug.apk`.

## Current scope and release notes

This first milestone wraps the existing responsive website in an Android app shell. Login, tests, bilingual content, timer, and result handling continue to use the existing website and its configured backend.

The debug APK is for installation/testing only. A signed release APK/AAB, privacy/data-safety review, Play Console setup, and physical-device testing are still required before Play Store release.
