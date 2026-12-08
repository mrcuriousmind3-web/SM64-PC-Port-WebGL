# SM64 Plus WebGL — Revamped Multi-Platform Edition

A revamped UI and multi-platform fork of [NotAn127/SM64-PC-Port-WebGL](https://github.com/NotAn127/SM64-PC-Port-WebGL), packaged via GitHub Actions for **Windows (`.exe`)**, **Linux (`.AppImage` / `.tar.gz`)**, and **Android (`.apk`)**, plus **GitHub Pages** for instant browser play.

## Downloads

Pre-built binaries are automatically compiled by GitHub Actions (`.github/workflows/build-apps.yml`) and published to the **Releases** tab:
- **Windows**: `SM64-Plus-WebGL-Windows.exe` (portable)
- **Linux**: `SM64-Plus-WebGL-Linux.AppImage` & `SM64-Plus-WebGL-Linux.tar.gz`
- **Android**: `SM64-Plus-WebGL-Android.apk`

> You still need your own unmodified **Super Mario 64 (USA)** ROM (`.z64` / `.n64` / `.v64`, SHA-1 `9bef1128717f958171a4afac3ed78ee2bb4e86ce`) to unlock the game files locally on your device.

## What Was Revamped

- **Modern Glassmorphic N64 UI** (`revamp.css`, `revamp-ui.js`): Frosted-glass ROM loader card, floating pill toolbar, refreshed modal dialogs, smooth animations, and platform detection badge.
- **Dedicated Credits & Respect Modal**: Accessible directly from the ROM screen and the top toolbar (`credits` button) to honor the original creators.
- **Automated Multi-Platform Packaging**:
  - Electron desktop wrapper (`electron/main.js`, `package.json`) serving the WebGL/WASM assets over `127.0.0.1` for Windows & Linux.
  - Capacitor Android configuration (`capacitor.config.json`) built into an installable `.apk` in CI.

## Credits & Respect

Huge respect to the original authors who made all of this possible:

- **[NotAn127](https://github.com/NotAn127/SM64-PC-Port-WebGL)** & **Claude (Anthropic)** — Original WebGL port, ROM-unlocking browser system, touch controls, layout editor, and PWA site.
- **[MorsGames](https://github.com/MorsGames/sm64plus)** — Super Mario 64 Plus.
- **[sm64-port](https://github.com/sm64-port/sm64-port)** & **[n64decomp/sm64](https://github.com/n64decomp/sm64)** — Super Mario 64 PC port and decompilation.
- **[Gumbo64](https://github.com/Gumbo64/sm64-binds)** — ROM-locking concept.
- **[Kazuhiko Arase](https://github.com/kazuhikoarase/qrcode-generator)** — `qrcode-generator` (MIT).

*Super Mario 64 is © Nintendo. This is a fan project, not affiliated with or endorsed by Nintendo.*
