# War of the Lions PSP slowdown patcher

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)
[![AI-assisted development](https://img.shields.io/badge/AI-assisted%20development-blueviolet.svg)](#credits)
[![Platform: PlayStation Portable](https://img.shields.io/badge/Platform-PlayStation%20Portable-2E6DB4)](#supported-isos)

Remove the slowdown during spell and skill animations in Final Fantasy Tactics:
The War of the Lions on PSP.

**[Open the web patcher](https://rlcodi.github.io/fft-psp-patch/)**

## Supported ISOs

| Original PSP release | Disc ID | ISO CRC32 |
| --- | --- | --- |
| USA | ULUS-10297 | `0D6A3D9F` |
| Europe | ULES-00850 | `0F7AE43C` |

## Using the browser patcher

Choose your unmodified `.iso`, click **Apply patch**, then **Download patched ISO**.
The patcher detects the release by CRC32 and checks the selected PPF against its
SHA-256 digest. Your ISO stays on your device.

For manual patching, download the [USA PPF](docs/patches/usa.ppf) or
[European PPF](docs/patches/europe.ppf) and apply it to the matching original ISO.

## Running locally

Run this from the repository root, then open <http://127.0.0.1:8000/>.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

The site uses static HTML, CSS, and JavaScript. GitHub Pages serves it from
`main:/docs`.

## Verification

Both bundled PPFs produced byte-for-byte matches against an independent PPF
implementation on synthetic disc images. PSP hardware launch testing is pending.

## Credits

- **endrift (credited as Archaemic in the PPF release)** developed the original animation slowdown fix and released it as part of LivePatch. [Original LivePatch release post](https://wololo.net/talk/viewtopic.php?t=10580)
- **Eternal248** converted the fix to PPF for the European release. The bundled file is Slowdown Fix Mark 2, version 2.0. [FFHacktics release thread](https://ffhacktics.com/smf/index.php?topic=9208.0) · [Author’s release listing](https://www.romhacking.net/hacks/979/) · [RetroAchievements archive](https://github.com/RetroAchievements/RAPatches/raw/main/PlayStation%20Portable/Fix/3236-FFT-SlowdownFix.zip)
- **Nexus** published the USA PPF. The bundled mirror copy matches the reported CRC32 `0E08B5B8` for the original attachment. [FFHacktics release post](https://ffhacktics.com/smf/index.php?topic=9208.msg191230#msg191230) · [PPSSPP forum mirror post](https://forums.ppsspp.org/showthread.php?page=30&tid=1141) · [Checksum reference](https://retroachievements.org/forums/topic/13793?comment=246637)
- **rlcodi** created the GT PSP QoL browser patcher. This page adapts its file picker, progress, and download flow. [Original GT PSP QoL patcher source](https://github.com/rlcodi/gt-psp-qol/blob/1955a8b391b91444892a9cbdd6fd3a5beb238244/docs/patcher.js)
- **OpenAI Codex** assisted with adapting the browser patcher and verifying the PPF application. [FFT web patcher source](docs)

The browser patcher source is licensed under [GPL-3.0](LICENSE). The bundled PPF files are third-party releases outside that license grant.
