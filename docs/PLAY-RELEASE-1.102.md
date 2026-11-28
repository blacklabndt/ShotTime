# Play release preparation — 1.102 (124)

The owner selected `com.blacklabndt.rthandbook.apk` for the existing Play Console listing on November 3, 2026. This differs from the sideload package `ca.kylekeith.shottime`; Android treats them as separate apps. Notes can be transferred using the existing backup/restore feature. No automatic cross-package migration is implemented.

`build-play.ps1` builds the Play package through `build-review.ps1 -ApplicationId com.blacklabndt.rthandbook.apk`, converts the APK resources to protobuf and packages an AAB. Java/JNI namespaces remain unchanged. The generated manifest uses fully qualified Java component names and a package-specific CSV provider authority. The default review APK build retains its original package.

Build tools used: Android SDK 36/build-tools 36.0.0, JDK 21, official AAPT2 9.5.0-16666295 and bundletool 1.18.3. Tool downloads reside in ignored `build/play-tools/`. Signing uses the existing local key; credentials are not included in source or artifacts.

## Verification

- Full `npm test` completed successfully after updating two menu expectations for the existing privacy-policy screen. The code-calculator UI test also opens and closes the privacy dialog.
- Android Java compilation, DEX packaging, APK 16 KB zip alignment and bundletool validation passed.
- Signed `dist/RT-Handbook-v1.102-play.aab`: 197,812,502 bytes; SHA-256 `4efc2eb9220b3201f4db2263ed8657b93f4bcaa425f7ea85fdb9ff0c792c0a8e`.
- Jarsigner verified the bundle signature. The existing self-signed certificate expires in 2054; standard certificate-chain/timestamp warnings remain.
- All 42 packaged app/voice files match local inputs. The bundle manifest declares the selected package, fully qualified native components and `com.blacklabndt.rthandbook.apk.csv` authority. No keystores are packaged.
- Bundletool's signed universal APK was installed successfully as a separate app on the owner's Samsung SM-S948W (Android 16). Package metadata confirms 124/1.102, and first launch plus creation of a fictional demo job/daily list worked. Play-delivered APK behavior and physical exposure validation are not yet verified.

## Console preparation

The default listing has descriptions, an icon, a feature graphic and four real UI screenshots using fictional demonstration records. Tools category and support email are configured. The closed Alpha track targets Canada and uses the owner's five-address tester list.

Privacy policy: https://blacklabndt.github.io/ShotTime/ — hosted from the policy-only `codex/privacy-policy-site` branch, commit `b847828`. The page was verified publicly accessible with HTTP 200.

Data safety discloses optional collection of voice recordings, identifiers and other user-generated content for app functionality, encrypted in transit and not claimed as ephemeral. User-initiated transfers/provider processing are excluded from Google's sharing label; provider processing remains explained in the policy. No remote deletion capability is claimed.

Google accepted the signed Play bundle as version 124 (1.102). The owner completed the payments profile. C$14.99 pricing and Google's converted regional equivalents were saved after the owner explicitly approved the regional prices; test availability remains Canada-only. The foreground-service declaration still requires accessible demonstration-video URLs for background microphone recording and the special-use shot timer. The form has the appropriate tasks selected and a timer explanation entered, but cannot be saved without videos. The owner connected a phone for a real demonstration recording; preparation is underway using a separate Play-package installation and fictional data.

## Submitted November 3, 2026

Recorded real microphone and timer demonstrations on the owner's Samsung phone. Verified microphone Listening state, ongoing notification and notification Stop; verified a 51-second timer outside the app, countdown notification, Time up and Stop. The edited video crops unrelated notifications and personal wallpaper, and uses fictional demo records. It is saved at `dist/play-demo/RT-Handbook-foreground-services.mp4` and uploaded to Drive: https://drive.google.com/file/d/1N9BM8-ubSM5tExKg-3ip05SxFpKCABxL/view . The owner explicitly approved anyone-with-link viewing and submission to Google. Readback verified anyone/reader permission with discovery disabled.

Both foreground-service declarations were saved with that video. Release validation has no blocking errors; the remaining two warnings concern missing deobfuscation and native debug-symbol files. Submitted all 14 pending changes, including Alpha 1.102 (124), listing and app-content declarations. Publishing overview visibly shows **Changes in review**, with automated quick checks still running at the last observation. Managed publishing is off, so approval will publish the closed test automatically. This is not an approval or a live-test confirmation.

Public production access additionally requires the closed-test participation criteria. Paid closed-test downloads require purchase; internal-test downloads are free but do not satisfy the closed-test requirement. The user's phone is no longer required for the submission.
