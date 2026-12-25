# zstddec history

## zstddec-types-export

Retired after published [0.3.4](https://npmx.dev/package/zstddec/v/0.3.4) passed the removal regression. [PR #77](https://github.com/donmccurdy/zstddec-wasm/pull/77) merged on 2026-10-18 as 6b5211082c81fdf553148ecb954980d863a1e754, from bcd3ada244140916e4fd95d91119a29e89d78029. Tag v0.3.4 resolves to ff24d680cc36af645d1e06d027f861e16ff79bf0. The 0.3.1→0.3.4 comparison changes the export target and version, not runtime/WASM behavior.

The one-line source correction changes the missing dist/zstddec.d.ts target to published dist/zstddec.d.mts. A strict consumer alone also passed on 0.3.1, so the meaningful regression explicitly checked that the exported declaration file exists; it rejected 0.3.1 with ENOENT and passed 0.3.4, alongside positive/negative decoder types and the compiled-WASM _init signature. [Release-test follow-up](https://github.com/donmccurdy/zstddec-wasm/pull/77#issuecomment-6278259293).

The earlier proposal [ece4515](https://github.com/iki/zstddec-wasm/commit/ece451503f1da5ba5cca020cbb63eb817d630aac) included a built-file test. The [maintainer requested removal](https://github.com/donmccurdy/zstddec-wasm/pull/77#issuecomment-6219911279) and suggested a separate attw check; [the response](https://github.com/donmccurdy/zstddec-wasm/pull/77#issuecomment-6222109027) records compliance. This retired the proposal's test, not the fix. Upstream CI runs 38879077443 and 38947638755 subsequently passed; no outstanding approval blocker was recorded.

The [retained source patch](history/types-export.patch) is historical, not an installable active series. Full consumer validation remains with the original consumer.

## 2026-11-20

The integrity-verified 0.3.4 npm tarball names `./dist/zstddec.d.mts` in its root `exports.types` entry and contains that exact file. The release tag still resolves to `ff24d680cc36af645d1e06d027f861e16ff79bf0`. The two recorded CI runs passed and PR #77 remains merged. The strict decoder and compiled-WASM results above belong to the original removal test. [Published package](https://www.npmjs.com/package/zstddec/v/0.3.4) · [Release commit](https://github.com/donmccurdy/zstddec-wasm/commit/ff24d680cc36af645d1e06d027f861e16ff79bf0) · [PR #77](https://github.com/donmccurdy/zstddec-wasm/pull/77)

## 2026-11-28

npm still lists 0.3.4 as latest. The fork branch resolves to the final reviewed commit `bcd3ada244140916e4fd95d91119a29e89d78029`, which incorporated the maintainer's request to drop the built-file test. Earlier proposal `ece4515` remains available separately. Version 0.3.4 retains the verified retirement recorded above. [npm dist-tags](https://registry.npmjs.org/-/package/zstddec/dist-tags) · [Final fork commit](https://github.com/iki/zstddec-wasm/commit/bcd3ada244140916e4fd95d91119a29e89d78029) · [Earlier proposal](https://github.com/iki/zstddec-wasm/commit/ece451503f1da5ba5cca020cbb63eb817d630aac)

## 2026-12-25

The frozen Windows x64 installation of [zstddec 0.3.4](https://registry.npmjs.org/zstddec/0.3.4) supplied both `dist/zstddec.d.mts` and `dist/zstddec-stream.d.mts`. TypeScript native-preview 7.0.0-dev.20260707.2 resolved `zstddec` and `zstddec/stream` under strict NodeNext checking. It accepted byte arrays and rejected a string passed to `decode` with TS2345.

Zstandard 1.6.0 compressed 131,072 bytes of repeated text. Under Bun 1.5.0 the standard WebAssembly decoder restored the input exactly. The streaming decoder also restored it after splitting the compressed frame at byte seven. The [types export fix](#zstddec-types-export) remains retired.
