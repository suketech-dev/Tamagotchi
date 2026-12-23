# Changelog

All notable changes to **Tamagotchi • Pocket Console** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.1] - 2026-12-23
### Fixed
- **WCAG 2.1 AA Contrast (6/6 PASS)**: Darkened `alabaster` theme `--ok-text` (`#166534` → `#14532d`) and `--shiny-text` (`#7c5200` → `#684300`) so all status/SHINY badges clear `>= 4.5:1`.

## [2.0.0] - 2026-12-23
### Final Official Release
- Closed out the production roadmap cleanly with all core features, tests, and documentation complete:
  - Retro Game Boy Handheld UI (`10:9` locked LCD, 3 WCAG 2.1 AA themes, zero emojis, `:focus-visible`).
  - 33 `1:1` native pixel Pokémon sprites, **Shiny Rare Variant**, **Live Day/Night Sky Sync**, and **Hall of Fame** (`20` entries).
  - 3 Mini-Games (`Guess`, `Star Catch`, `Memory Match 4×2`), **Game Feel & Juice** (squash-and-stretch, trauma micro-shake, floating pop-ups), **Petting Combo**, and **Daily Care Goals**.
  - 12 Chiptune 8-bit SFX with Master Gain Bus + volume slider.
  - **Force Update System** (`minVersion` / `forceUpdate`) + Safe SW Refresh + Auto Re-check.
  - **Save Schema v4** with `.bak` fallback, Backup/Restore JSON, and automated CI checks (`npm run check:version` + `npm run test:migrations`).
- Deferred Multi-Slot Care and Native Android Home Screen Widget to optional `v2.1+`.

## [1.5.1] - 2026-12-23
### Fixed
- **Save Integrity (`sanitizeLoadedSave`)**: Standardized all fields in `merged` to read from migrated `working` instead of mixing `parsed`.
- **Egg Reset Preservation**: `confirmResetBtn` now preserves `state.daily` progress across egg resets.
- **WCAG 2.1 AA Contrast Across All 3 Themes**: Added semantic `--ok-*` and `--shiny-*` CSS tokens for `alabaster`, `sage`, and `graphite` themes so status/SHINY badges stay crisp on light backgrounds.
- **Keyboard Accessibility**: Added global `:focus-visible` outlines for buttons, inputs, and focusable controls.

### Added
- **Automated Migration & Force Update Test (`scripts/test-migrations.mjs`)**: Wired into `package.json` (`npm run test:migrations`) and GitHub Actions CI (`android.yml`).

## [1.5.0] - 2026-12-23
### Added
- **Game Feel & Juice**: Added eased squash-and-stretch sprite animations, decaying quadratic trauma micro-shake (`maxOffset = 4px`), and crisp floating pixel feedback pop-ups (`+24 HGR`, `+14 HPY`, `CLEAN!`, `+30 HP`, `+2 BOND`, `COMBO x3!`, `DAILY +20`). Respects `prefers-reduced-motion`.
- **Petting Combo Streak**: Consecutive pets within `10s` build a combo counter; every 3rd pet grants bonus happiness, Bond XP (`+3`), extra hearts, and a celebratory pop.
- **Daily Care Goals (`SAVE_VERSION = 4`)**: Three daily goals inside the Care Center modal (`Feed 2`, `Play 1`, `Care/Pet 3`) with automatic local-day reset and `+20 Bond XP` completion reward. Added safe `MIGRATIONS[3]`.

## [1.4.1] - 2026-12-23
### Changed
- **Bezel Brand Strip Declutter**: Moved `age` and `weight` from the crowded top bezel strip into `#lcdFooter` so `POCKET PET`, `Lv/Score`, and speaker grille never collide on narrow phones.
- **Concentric Handheld Geometry**: Increased bottom padding on `.console-chassis` (`20px`) and `.screen-bezel` (`12px`), and shaped `#evoRowBtn` with concentric `border-radius: 6px 6px 18px 6px` to hug the curved DMG-01 bezel corner.
- **Tighter Vertical Rhythm & Short-Screen Fit**: Balanced `.hig-card` padding/gap, `#toastBar` height/divider, `.pad-btn` typography (`12.5px`, `line-height: 1.1`), and `<= 700px` viewport rules.

## [1.4.0] - 2026-12-23
### Added
- **Force Update System**: Added `minVersion` and `forceUpdate` contract in `www/version.json`. Older clients below `minVersion` or when `forceUpdate: true` see a hard-locked update modal (no dismiss button, backdrop click, or `Escape` bypass) with high-contrast red `FORCE` badge.
- **Safe OTA & Service Worker Refresh**: `applyAppUpdate()` saves pet state first, sends `SKIP_WAITING` to waiting Service Workers, unregisters stale SWs, clears Cache Storage, and reloads cleanly.
- **Automatic Re-checks**: Re-checks `version.json` on `visibilitychange` (throttled `60s`), `online`, and every `10` minutes while visible.

### Changed
- `scripts/check-version.mjs` now validates `minVersion` (SemVer `<= version`) and `forceUpdate` (boolean) in `www/version.json`.

## [1.3.0] - 2026-12-23
### Added
- **Shiny Rare Variant**: Random rare shiny palette roll on egg hatch (`1/12` base odds, `1/6` when species is already collected), persisted across all evolutions of that pet.
- **Pixel Glint & SHINY Badges**: Subtle integer-pixel sparkle glints on the LCD (respecting `prefers-reduced-motion`), `[SHINY]` tag on LCD footer, Shiny border/preview in Collection modal, and `SHINY` badge in Hall of Fame.
- **Save Schema Migration (`v2 -> v3`)**: Automatic non-destructive migration initializing `isShiny` and `shinyCollection` (`SAVE_VERSION = 3`).

### Fixed
- Resetting for a new egg now preserves `shinyCollection`, `hallOfFame`, and `sfxVolume`.

## [1.2.0] - 2026-12-23

### Added
- **Hall of Fame & Evolution Log:** Added tabbed view (`สมุดสะสม` | `ประวัติการเลี้ยง`) inside the Collection modal recording up to 20 completed final/Eevee evolutions (name, stage, age, Bond Lv, care score, date).
- **Chiptune SFX Pack & Master Gain Bus:** Routed Web Audio tones through a shared `masterGainNode` with squared volume-slider curve (`#sfxVolumeSlider` in Settings), subtle pitch variation (`±3%`), and new 8-bit cues (`sfxHatch`, `sfxSick`, `sfxMatch`, `sfxWin`).
- **Save Migration `v1 → v2`:** Pure `MIGRATIONS[1]` upgrade path preserving all existing `v1.0.0`/`v1.1.0` saves while adding `hallOfFame` and `sfxVolume`.

### Changed
- Synced all version references and service worker cache (`tamagotchi-v1.2.0`) to `1.2.0`.

## [1.1.0] - 2026-12-23

### Added
- **Live Day/Night & Sleep Cycle:** LCD ambient sky now syncs with local device clock (morning/day pixel sun & clouds, 17:00–18:59 subtle warm dusk horizon, 19:00–05:59 starry night & moon) plus gentle bedtime nudge after 22:00 when energy `< 65%`.
- **Backup / Restore Save (JSON):** Added Export/Import Save buttons in Settings with `saveVersion: 1`, automatic `.bak` backup slot before writes, schema sanitization, and rejection of newer save versions.
- **Mini-Game #3 (Memory Match / จับคู่พิกเซล 4×2):** Pure board state puzzle with input lock during card flip-back (`650ms`), Bond XP bonus for `<= 6` moves, and restart/exit controls.

### Changed
- Synced all version references and service worker cache (`tamagotchi-v1.1.0`) to `1.1.0`.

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
