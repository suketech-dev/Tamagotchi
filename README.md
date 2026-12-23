# Tamagotchi • Pocket Console (`v1.4.1`)

Retro **Game Boy Handheld** virtual pet mobile web & Android app powered by **Capacitor 8 + Vercel Instant OTA + Offline Service Worker + GitHub Actions CI**.

- **Live Web App (OTA):** https://tamagotchi-ten-iota.vercel.app
- **Android APK / AAB Releases:** https://github.com/suketech-dev/Tamagotchi/releases/latest

## Features (`v1.4.1`)

- **Authentic Retro Game Boy Handheld UI (`10:9`):**
  - Molded handheld shell (`max-width: 396px`, centered on all phone aspect ratios), recessed dark lens bezel, glowing red `POWER` LED, diagonal speaker grille slots, dot-matrix/scanline LCD texture, blocky HP-style stat bars, and 3D tactile press-down buttons with burgundy hero **เกม** button
  - **3 Game Boy Console Themes** (WCAG 2.1 AA verified `>= 5.32:1`): **Midnight Dark** (`graphite`, default), **Classic DMG-01 Grey** (`alabaster`), and **Pocket Kiwi Sage** (`sage`)
  - **Frameless `2.8s` Boot Splash Screen** featuring your saved Pokémon with a stepped Game Boy progress bar
- **33 Crisp Pixel Pokémon (`1:1` Native Sprites):**
  - System-managed evolution across full 3-stage chains and **8 behavior-driven Eevee branches**
  - Read-only **Collection Gallery (`สะสม X/33`)** with silhouettes for undiscovered forms
- **Intentional Deep Evolution Pacing:**
  - `Egg` (`3 นาที`, tappable early) → **Stage 1 → 2** (`+1 ชม.`) → **Stage 2 → Final** (`+3 ชม.`, total `4 ชม. 3 นาที`) • **Eevee → 8 branches** (`+3 ชม.`)
  - **Growth Pause (`หยุดโต`):** Pauses automatically (`0x`) when sick or hunger/happy `< 25%`
  - **Care Bonus & Gate:** `+25%` faster growth in top condition; requires healthy (`>= 60%`), hunger/happy `>= 35%`, `< 3` poops, and **`Lv.2+` Bond Level** for Final & Eevee evolutions
  - **Offline Growth:** `40%` rate capped at `30 นาที/รอบ` when healthy before closing
- **Care, Notifications & Mini-Games:**
  - Care & Notification Center (`#alertLogModal`), pulsing unclipped attention dots, Care Streak, Hard/Normal care mode toggle
  - Real-time **Star Catch** + **Jump Guess** mini-games and persistent **Bond Level (`Lv.1+`)**
  - Web Notification API + Native Android Local Notifications (`@capacitor/local-notifications ^8.0.0`)
- **Offline PWA & Instant OTA:**
  - Offline Service Worker (`www/sw.js`, cache `tamagotchi-v1.4.1`)
  - Checks `www/version.json` (`Cache-Control: no-cache`) with `6s` timeout on launch and resume
  - Accessibility: `prefers-reduced-motion`, `prefers-reduced-transparency`, `:focus-visible`, `44×44px` touch targets, `10px+` minimum font floor

## Project Structure

```text
├── assets/
│   ├── icon.png                 # 1024×1024 master launcher icon
│   └── icon-foreground.png      # Android adaptive icon foreground
├── www/
│   ├── index.html               # Single-file Game Boy Pocket Console app (v1.4.1)
│   ├── manifest.json            # Fullscreen PWA manifest (#0d0d13)
│   ├── sw.js                    # Offline Service Worker (tamagotchi-v1.4.1)
│   ├── version.json             # Single source of truth for OTA & APK version (1.4.1)
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── package.json                 # v1.4.1
├── capacitor.config.json        # Capacitor 8 (com.pocket.tamagotchi) Instant OTA config
├── vercel.json                  # no-cache & security headers for Instant OTA
└── .github/workflows/android.yml
```

## Versioning & Release Flow (SemVer 2.0.0)

1. Update `www/version.json` (single source of truth), `www/sw.js`, `package.json`, `README.md`, and `APP_VERSION` / `CHANGELOG_NOTES` in `www/index.html` to the same SemVer string.
2. Commit, push to `main`, and push the release tag (e.g. `v1.4.1`):
   - **Vercel** deploys instantly to https://tamagotchi-ten-iota.vercel.app
   - **GitHub Actions** syncs Android `versionName` / `versionCode` and builds `Tamagotchi.apk` (and `Tamagotchi.aab` when signing secrets are set).

## Signed Release APK & Google Play AAB

GitHub Actions automatically builds a signed `Tamagotchi.apk` and `Tamagotchi.aab` when these 4 Repository Secrets are configured (**Settings → Secrets and variables → Actions**):

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

## Force Update (`www/version.json`)
To force older clients to update before continuing play, edit `www/version.json` and deploy:
- Set `"forceUpdate": true` to lock all versions older than `"version"`, **or**
- Raise `"minVersion"` (e.g. `"minVersion": "1.4.1"`) to lock every client below that version.
