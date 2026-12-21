# Tamagotchi • Pocket Console (v6.0.0)

**Apple HIG Optical Liquid Glass** virtual pet web & Android app powered by **Capacitor 8 (Android 16 / API 36) + Vercel Instant OTA + GitHub Actions**.

- **Live Web App (OTA):** https://tamagotchi-ten-iota.vercel.app
- **Android APK Release:** https://github.com/suketech-dev/Tamagotchi/releases/latest

## Features

- **16 High-Resolution Pixel Characters:**
  - **12 Classic Tamagotchi (`32×32` HD):** Mametchi, Kuchipatchi, Ginjirotchi, Maskutchi, Tarakotchi, Nyorotchi, Mimitchi, Pochitchi, Zuccitchi, Hashizoutchi, Kusatchi, Kabutotchi
  - **4 Special Characters (`17×20` Native Pixel):** Tinky, Dipsy, Laa-Laa, Po
- **System-Managed Evolution & Collection:**
  - Natural lifecycle: `Egg` → `Babytchi` → `Marutchi` → `Tamatchi` → **Random Adult** (tiered by `Care Score`)
  - Read-only **Collection Gallery (`เต็มวัย X/16`)** with silhouettes (`???`) for undiscovered forms
- **Apple Optical Liquid Glass (`developer.apple.com/design`):**
  - Clean architectural silver backdrop (`#f7f4f8`), blueprint circle guides, vivid green & cyan-blue-violet color capsules behind crystal-clear `blur(6px)` glass rims, meniscus highlights
  - Full-screen **Edge-to-Edge Immersive** layout (web + native Android `MainActivity.java` `WindowInsetsControllerCompat` + `manifest.json` `display: "fullscreen"`)
  - Accessibility: `prefers-reduced-transparency`, `prefers-reduced-motion`, `:focus-visible`, `44pt+` touch targets, `11px` Caption 2 floor
- **Cute Hatching Splash Screen:** Floating optical glass lens animating pixel `Egg` → `Babytchi` with sparkles and smooth progress bar
- **v4.0 Living Stage, 2-Game Arcade & Bond Level:** Drifting pixel clouds & starry night sky on LCD, real-time **Star Catch** + **Jump Guess** mini-games in Optical Liquid Glass, and persistent **Bond Level (`Lv.1+`)**
- **Crisp LED Display:** `3x DPR` HiDPI rendering, `4×4px` micro-matrix overlay, integer pixel snapping, soft elliptical ambient ground shadow
- **Instant OTA & Mandatory Force Update:** Checks `www/version.json` (`Cache-Control: no-cache`) on launch and foreground resume; blocks interaction until updated
- **Synced Versioning & Custom Launcher Icons:** GitHub Actions reads `www/version.json` to sync Android `versionName` / `versionCode` and generates all 5 mipmap icon densities from `assets/icon.png`

## Project Structure

```text
├── assets/
│   ├── icon.png                 # 1024×1024 master launcher icon
│   └── icon-foreground.png      # Android adaptive icon foreground
├── www/
│   ├── index.html               # Single-file Pocket Console app (v6.0.0)
│   ├── manifest.json            # Fullscreen PWA manifest (#f7f4f8)
│   ├── version.json             # Single source of truth for OTA & APK version (6.0.0)
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── package.json                 # v6.0.0
├── capacitor.config.json        # Capacitor 8 (Android 16 / API 36) Instant OTA config (#f7f4f8)
├── vercel.json                  # no-cache rules for Instant OTA
└── .github/workflows/android.yml
```

## Versioning & Release Flow (SemVer 2.0.0)

1. Update `www/version.json` (single source of truth), `package.json`, `README.md`, and `APP_VERSION` / `CHANGELOG_NOTES` in `www/index.html` to the same SemVer string.
2. Commit and push to `main`:
   - **Vercel** deploys instantly → installed apps trigger **Force Update**.
   - **GitHub Actions** automatically syncs Android `versionName` & `versionCode` (`MAJOR*10000 + MINOR*100 + PATCH`), applies custom icons & immersive fullscreen, and publishes `Tamagotchi.apk`.

## Signed Release APK & Google Play AAB (Production)
GitHub Actions รองรับการบิลด์ `Tamagotchi.apk` (Signed Release) และ `Tamagotchi.aab` อัตโนมัติเมื่อเพิ่ม Repository Secrets 4 ค่า:
1. สร้าง Keystore 1 ครั้ง:
   ```bash
   keytool -genkey -v -keystore release.keystore -alias tamagotchi -keyalg RSA -keysize 2048 -validity 10000
   base64 -w 0 release.keystore > keystore.b64
   ```
2. เพิ่มใน **GitHub Repo → Settings → Secrets and variables → Actions**:
   - `ANDROID_KEYSTORE_BASE64` (เนื้อหาจาก `keystore.b64`)
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (`tamagotchi`)
   - `ANDROID_KEY_PASSWORD`
