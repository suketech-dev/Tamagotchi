# Tamagotchi • Pocket Console (v2.8.2)

Minimalist **Monochrome Apple HIG** virtual pet web & Android app powered by **Capacitor 6 + Vercel Instant OTA + GitHub Actions**.

- **Live Web App (OTA):** https://tamagotchi-ten-iota.vercel.app
- **Android APK Release:** https://github.com/suketech-dev/Tamagotchi/releases/latest

## Features

- **16 High-Resolution Pixel Characters:**
  - **12 Classic Tamagotchi (`32×32` HD):** Mametchi, Kuchipatchi, Ginjirotchi, Maskutchi, Tarakotchi, Nyorotchi, Mimitchi, Pochitchi, Zuccitchi, Hashizoutchi, Kusatchi, Kabutotchi
  - **4 Special Characters (`17×20` Native Pixel):** Tinky, Dipsy, Laa-Laa, Po
- **System-Managed Evolution & Collection:**
  - Natural lifecycle: `Egg` → `Babytchi` → `Marutchi` → `Tamatchi` → **Random Adult** (tiered by `Care Score`)
  - Read-only **Collection Gallery (`เต็มวัย X/16`)** with silhouettes (`???`) for undiscovered forms
- **Crisp LED Display:** `3x DPR` HiDPI rendering, `4×4px` micro-matrix overlay, integer pixel snapping, balanced `45–50%` character scale
- **Apple HIG Monochrome Console:** Light / Stone / OLED Dark themes, zero emojis (Lucide icons + pixel sprites), single unified 3×2 touch pad, `100dvh` no-scroll mobile layout
- **Instant OTA & Mandatory Force Update:** Checks `www/version.json` (`Cache-Control: no-cache`) on launch and foreground resume; displays a blocking centered patch modal until updated
- **Custom Launcher Icons:** Automated Android mipmap (`mdpi`–`xxxhdpi`) & PWA icons generated in GitHub Actions from `assets/icon.png`

## Project Structure

```text
├── assets/
│   ├── icon.png                 # 1024×1024 master launcher icon
│   └── icon-foreground.png      # Android adaptive icon foreground
├── www/
│   ├── index.html               # Single-file Pocket Console app (v2.8.2)
│   ├── manifest.json            # PWA manifest (#f2f2f4)
│   ├── version.json             # Remote OTA version & patch notes
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── capacitor.config.json        # Capacitor 6 Instant OTA config
├── vercel.json                  # no-cache rules for Instant OTA
└── .github/workflows/android.yml
```

## Release Flow (OTA Update)

1. Update `APP_VERSION` & `CHANGELOG_NOTES` in `www/index.html` and match them in `www/version.json`.
2. Commit and push to `main`:
   - **Vercel** deploys instantly → installed apps prompt **Force Update**.
   - **GitHub Actions** builds and publishes `Tamagotchi.apk` (only needed to reinstall when native config or launcher icons change).
