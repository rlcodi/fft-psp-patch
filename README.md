# War of the Lions PSP Slowdown Patcher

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

## Using the Browser Patcher

Choose your unmodified `.iso`, click **Apply patch**, then **Download Patched ISO**.
The patcher detects the release by CRC32 and checks the selected PPF against its
SHA-256 digest. Your ISO stays on your device.

For manual patching, download the [USA PPF](docs/patches/usa.ppf) or
[European PPF](docs/patches/europe.ppf) and apply it to the matching original ISO.

## Running Locally

Run this from the repository root, then open <http://127.0.0.1:8000/>.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

The site uses static HTML, CSS, and JavaScript. GitHub Pages serves it from
`main:/docs`.

## Verification

Both bundled PPFs produced byte-for-byte matches against an independent PPF
implementation on synthetic disc images. PSP hardware launch testing is pending.

The GPL-3.0 license covers the browser patcher source. The bundled PPFs retain their original terms.

## Credits

- endrift (Archaemic) created the original slowdown fix. [LivePatch release](https://wololo.net/talk/viewtopic.php?t=10580)
- Eternal248 made the European PPF. [FFHacktics release thread](https://ffhacktics.com/smf/index.php?topic=9208.0)
- Nexus made the USA PPF. [FFHacktics release post](https://ffhacktics.com/smf/index.php?topic=9208.msg191230#msg191230)
- Marc Robledo’s [Rom Patcher JS](https://www.marcrobledo.com/RomPatcher.js/) provides the browser decoder in the reference patcher. [MIT license](https://github.com/rlcodi/gt-psp-qol/blob/main/docs/vendor/rompatcher/LICENSE)
