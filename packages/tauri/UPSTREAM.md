# Upstream and fork references

Reviewed December 25, 2026. Tauri #14472 concerns Android initialization and #16366 concerns a native addon crash on Node 26. Both remain open. The recorded Bun callback-lifetime adapter is published at its original fork head. [Issue #14472](https://github.com/tauri-apps/tauri/issues/14472) · [Issue #16366](https://github.com/tauri-apps/tauri/issues/16366) · [Adapter](https://github.com/iki/tauri/commit/4cfdc3bbcfc4c32d5998f22281db0a628e0261c3)

On December 22, [shwetankg07 reported an abort on Linux](https://github.com/tauri-apps/tauri/issues/16366#issuecomment-7949649071) with Node 22 and 26.12 when the working directory lacked a Tauri project. A small project using a Cargo stand-in finished on both versions. This narrows the reported failure path. The Windows Bun callback test and a packaged build remain separate checks.

- https://github.com/iki/tauri/blob/4cfdc3bbcfc4c32d5998f22281db0a628e0261c3/downstream/NATIVE-LIFETIME.md
- https://github.com/iki/tauri/commit/4cfdc3bbcfc4c32d5998f22281db0a628e0261c3
- https://github.com/iki/tauri/tree/codex/bun-native-lifetime
- https://github.com/orgs/tauri-apps/discussions/5837
- https://github.com/tauri-apps/tauri
- https://github.com/tauri-apps/tauri/blob/dev/.github/CONTRIBUTING.md
- https://github.com/tauri-apps/tauri/issues/14472
- https://github.com/tauri-apps/tauri/issues/16366
- https://github.com/tauri-apps/tauri/compare/tauri-cli-v2.12.4...tauri-cli-v2.12.6
- https://github.com/tauri-apps/tauri/blob/tauri-cli-v2.12.6/crates/tauri-cli/src/lib.rs
- https://github.com/tauri-apps/tauri/blob/tauri-cli-v2.12.6/crates/tauri-cli/src/completions.rs
- https://github.com/tauri-apps/tauri/blob/tauri-cli-v2.12.6/packages/cli/src/lib.rs
- https://v2.tauri.app/release/
