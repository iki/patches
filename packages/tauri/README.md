# Tauri CLI

Related packages: @tauri-apps/cli, bun. [History](HISTORY.md) · [Upstream references](UPSTREAM.md).

On December 25, 2026, npm selected CLI 2.13.1. Both callback fixtures passed on Windows x64 with Bun 1.4.2 and 1.5.0. The catalog retains the adapter pending an identified upstream repair and unguarded acceptance in a packaged build. [Release](https://v2.tauri.app/release/) · [Previous run](HISTORY.md#2026-12-22)

## tauri-native-lifetime

Bun can exit before the Tauri native callback settles, leaving a CLI operation incomplete. The adapter keeps the tooling process alive until success or rejection and always releases that lifetime handle.

- Kind: host-adapter. Historical package pins: @tauri-apps/cli 2.12.1 and 2.12.4. The 2.13.1 guarded regression passed on Bun 1.4.2 and 1.5.0.
- Prerequisites: none.
- Upstream: [recorded disposition](https://github.com/tauri-apps/tauri/blob/dev/.github/CONTRIBUTING.md), current-reproduction-and-coordination-needed.
- Reusable fork: [codex/bun-native-lifetime](https://github.com/iki/tauri/tree/codex/bun-native-lifetime), head [4cfdc3bbcfc4c32d5998f22281db0a628e0261c3](https://github.com/iki/tauri/commit/4cfdc3bbcfc4c32d5998f22281db0a628e0261c3), comparison base 136a28eaa879e8aa706f9b2e05a050c46dcc1f4f.
- Artifacts: [packages/tauri/adapters/native-lifetime.ts](../../packages/tauri/adapters/native-lifetime.ts), [packages/tauri/adapters/tauri-cli.ts](../../packages/tauri/adapters/tauri-cli.ts), [packages/tauri/adapters/native-lifetime.mjs](../../packages/tauri/adapters/native-lifetime.mjs), [packages/tauri/adapters/bun-tauri.mjs](../../packages/tauri/adapters/bun-tauri.mjs), [packages/tauri/adapters/native-lifetime.test.mjs](../../packages/tauri/adapters/native-lifetime.test.mjs).
- Regression evidence includes the [guarded lifetime test](adapters/native-lifetime.test.mjs) and the [unguarded CLI 2.13.1 callback test](tests/2.13.1/native-callbacks.test.mjs).

Historical unguarded CLI 2.12.1 failed 10/160 launches; unguarded 2.12.3 and 2.12.4 completed 160/160 without an identified resolving change. Retention is conservative. The portable regression covers 160 native launches, rejection and callback cleanup. Upstream requires current reproduction and personal human coordination before proposing a contribution.

Removal: Identify the resolving upstream change and verify deterministic success/rejection/cleanup and actual native CLI completion without the guard.
