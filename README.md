# War of the Lions PSP slowdown patcher

A browser patcher for Final Fantasy Tactics: The War of the Lions. It removes
the slowdown during spell and skill animations. Choose your original ISO and
click **Apply patch**, then **Download patched ISO**. The ISO is processed
locally in a web worker.

| Original PSP release | Disc ID | ISO CRC32 |
| --- | --- | --- |
| USA | ULUS-10297 | `0D6A3D9F` |
| Europe | ULES-00850 | `0F7AE43C` |

To run locally, serve the static site from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open <http://127.0.0.1:8000/>. For GitHub Pages, select the `main` branch and
`/docs` as the source.

The USA fix is Nexus’s patch, distributed in the
[PPSSPP forum mirror](https://www.mediafire.com/file/gjyzura59g78sb2/).
The European fix is Eternal248’s PPF conversion of Archaemic’s fix,
distributed in the [RetroAchievements patch archive](https://github.com/RetroAchievements/RAPatches/raw/main/PlayStation%20Portable/Fix/3236-FFT-SlowdownFix.zip).
