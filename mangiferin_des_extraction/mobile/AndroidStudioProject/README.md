# Mangiferin Lab Android wrapper

This is a native Android WebView shell around the main Virtual Lab, Story Mode, Research Studio, and a separate Reference Library page. The HTML, CSS, JavaScript, portraits, PWA metadata, draft DOE/templates, preloaded reference list, literature dossier, archived/superseded protocol (do not execute), legacy warning, and character audio are bundled under `app/src/main/assets/www/`; the app works offline and does not depend on the temporary preview server. The screenshot-aligned schedule still needs approved-export comparison, and the DPPH response/method gates remain pending.

## Build

1. Open this directory in Android Studio.
2. Use JDK 17, install Android SDK Platform 35, and let the included Gradle 8.9 wrapper resolve the Android Gradle Plugin and AndroidX WebKit dependency.
3. Select **Build → Build Bundle(s) / APK(s) → Build APK(s)**, or run `./gradlew assembleDebug` from this folder.
4. Install the generated debug APK from `app/build/outputs/apk/debug/app-debug.apk` on Android 10 or newer. For distribution, use **Generate Signed Bundle / APK…** and sign a release build.

The package includes the Gradle wrapper but no compiled APK. This workspace has no Android SDK/JDK toolchain, so compilation must run on an Android Studio build machine.

## Implementation notes

- Uses AndroidX `WebViewAssetLoader` to serve the bundled site from a local HTTPS origin; it does not enable `file://` access.
- The INTERNET permission is used for the WebView’s local HTTPS asset origin. WebView subresource requests to other hosts are blocked; user-opened external links are handed to the system browser.
- JavaScript and DOM storage are enabled for the existing simulation, browser-local mission state, and the separate editable Reference Library. Reference records stay on the device; use that page’s JSON export/import to make or restore a backup.
- `file://` access remains disabled. A narrow WebChromeClient file-picker handler opens the Android system document picker for a user-selected JSON reference backup; no broad storage permission is requested.
- Voice playback remains user-initiated, in line with mobile browser/WebView media policies.
- Story Mode and Research Studio text/CSV/JSON exports use the existing JavaScript bridge and save through Android `MediaStore` to `Downloads/MangiferinLab`.
- The Android wrapper provides no experimental or analytical results; the app remains a training simulation.
