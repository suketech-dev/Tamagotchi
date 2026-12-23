# Tamagotchi • Pocket Console (`v2.0.1`) — Final

Self-contained retro **Game Boy Handheld** virtual pet built as a single-file mobile web app (`www/index.html`) and packaged for Android with **Capacitor 8 LTS**, **Vercel Instant OTA**, **Offline Service Worker**, and **GitHub Actions CI**.

- **Live Web App (Vercel):** https://tamagotchi-ten-iota.vercel.app
- **Android APK / AAB Releases:** https://github.com/suketech-dev/Tamagotchi/releases/latest
- **Repository:** https://github.com/suketech-dev/Tamagotchi

## Key Features
- **Retro Game Boy Handheld UI:** Centered `max-width: 396px`, locked `10:9` LCD viewport, red POWER LED, speaker grille, tactile 3D button pad, concentric bezel framing, zero emojis.
- **3 WCAG 2.1 AA Themes:** Midnight Dark (`graphite`, default), Classic DMG-01 Grey (`alabaster`), and Pocket Kiwi Sage (`sage`) with semantic `--ok-*` / `--shiny-*` tokens and `:focus-visible` outlines.
- **33 Native `1:1` Pixel Pokémon Sprites:** System-managed evolution pacing (~4h 3m total), growth pause/boost conditions, care-gate, and **Shiny Rare Variant** (`1/12` base odds, `1/6` when already collected) with pixel glints.
- **3 Mini-Games & Gameplay Loop:** Guess Direction, Star Catch, and Memory Match (`4×2` ABXY), **Petting Combo**, **Daily Care Goals** (`+20 Bond XP`), **Live Day/Night Sky Sync**, and **Hall of Fame** (`20` entries).
- **Chiptune Audio (12 SFX):** 8-bit Web Audio pack with Master Gain Bus (squared loudness curve) and volume slider.
- **Safe Save System (`SAVE_VERSION = 4`):** Automatic `.bak` fallback, Backup/Restore JSON, and tested migration chain (`v1 → v2 → v3 → v4`).
- **Force Update & Instant OTA:** Optional vs. hard-locked Force Update via `www/version.json`, safe SW `SKIP_WAITING` + cache purge, and auto re-checks on foreground/online/10m interval.

## Force Update (`www/version.json`)
To require older clients to update before continuing play, edit `www/version.json` and deploy:
- Set `"forceUpdate": true` to lock every client older than `"version"`, **or**
- Raise `"minVersion"` (e.g. `"minVersion": "2.0.0"`) to lock every client below that version.

## Verification & CI Commands
```bash
npm run check:version     # Verify version parity across all 6 files + Force Update contract
npm run test:migrations   # Run save migration chain (v1->v4) & Force Update policy tests
```

## Final Closeout Smoke Test Checklist
- [ ] Hatch egg (tap warmth or wait) and verify starter sprite + Shiny glint logic.
- [ ] Test petting combo (`3` taps within `10s`) and confirm floating pop-up + Bond XP.
- [ ] Play all 3 mini-games (`Guess`, `Star Catch`, `Memory Match 4×2`).
- [ ] Open Care Center modal and verify Daily Care Goals progress & reset preservation.
- [ ] Test Backup/Restore JSON and switch across all 3 themes (`graphite`, `alabaster`, `sage`).
- [ ] Verify offline reload via Service Worker and Force Update check against Vercel `version.json`.
- [ ] Confirm GitHub Actions CI (`android.yml`) passes checks and attaches Signed Release APK/AAB.

## Out of Scope (Deferred to `v2.1+`)
- Multi-Slot Care (up to 3 pets)
- Native Android Home Screen Widget
