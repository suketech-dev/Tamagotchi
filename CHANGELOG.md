# Changelog

All notable changes to **Tamagotchi • Pocket Console** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-12-23

### Added
- `CHANGELOG.md` following Keep a Changelog format for release tracking.
- Automated version-parity guard (`scripts/check-version.mjs` / `npm run check:version`) verifying `package.json`, `www/version.json`, `www/sw.js`, `www/index.html`, `README.md`, and `CHANGELOG.md`.
- CI gate in `.github/workflows/android.yml` to run `npm run check:version` before installing dependencies and building APK/AAB.

### Changed
- Synced all project version references to `1.0.1` (`tamagotchi-v1.0.1` service worker cache).

## [1.0.0] - 2026-12-22

### Added
- Official Production Release featuring **Retro Game Boy Handheld** UI (`max-width: 396px`, locked `10:9` LCD viewport, red `POWER` LED, speaker grille slots, and 3D tactile buttons).
- 3 Game Boy console themes (**Midnight Dark** default, **Classic DMG-01 Grey**, **Pocket Kiwi Sage**) verified WCAG 2.1 AA (`>= 5.32:1`).
- Frameless `2.8s` boot splash screen with stepped retro progress bar.
- 33 crisp `1:1` native pixel Pokémon sprites with read-only collection gallery (`สะสม X/33`).
- Extended intentional evolution pacing (`egg` `3m` → Stage 1→2 `+1h` → Stage 2→Final `+3h` / Eevee 8 branches `+3h`), growth pause when sick or hunger/happy `< 25%`, `+25%` top-care boost, `Lv.2+` bond gate for Final/Eevee evolutions, and `40%` offline growth capped at `30m`.
- Offline Service Worker (`www/sw.js`), Native Android Local Notifications (`@capacitor/local-notifications ^8.0.0`), Instant OTA (`www/version.json` with `6s` timeout), and Signed Release APK/AAB GitHub Actions workflow.
