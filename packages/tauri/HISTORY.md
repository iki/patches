# Tauri history

No lifetime fix has been retired. Unguarded CLI 2.12.1 failed 10/160 observed launches. Unguarded 2.12.3 and 2.12.4 each completed 160/160, and guarded acceptance included native launches plus rejection/cleanup. No resolving upstream change was identified; passing timing samples alone do not establish resolution. The JavaScript native callback mechanism was unchanged in the recorded 2.12.3 → 2.12.4 upgrade.

Unrelated reports [#14472](https://github.com/tauri-apps/tauri/issues/14472) and [#16366](https://github.com/tauri-apps/tauri/issues/16366) do not establish this callback-lifetime defect or its repair. Current reproduction and human contributor coordination remain necessary before proposing an upstream change.

## 2026-11-20

With the published Windows x64 CLI 2.12.6 and Bun 1.4.2, the guarded fixture completed 160/160 native `--version` launches, preserved the CLI's nonzero exit on an invalid option, and released the lifetime handle on delayed callback success and rejection. The CLI's argument parser exits directly on these two arguments. The version and usage-error probes exercise process output and exit status. [Guarded fixture](adapters/native-lifetime.test.mjs) · [Upstream parser](https://github.com/tauri-apps/tauri/blob/tauri-cli-v2.12.6/crates/tauri-cli/src/lib.rs)

An unguarded check called `require("@tauri-apps/cli").run(["completions", "--shell", "bash", "--output", file], "tauri")` in a fresh Bun process for each invocation. The native operation wrote a completion file, and the JavaScript fulfillment handler observed `true` in 160/160 launches on Bun 1.4.2 and 160/160 on Bun 1.4.5. Giving the output file a missing parent directory invoked the rejection handler and exited 1 on each runtime. Packaged-build acceptance remains outstanding. [Native binding](https://github.com/tauri-apps/tauri/blob/tauri-cli-v2.12.6/packages/cli/src/lib.rs) · [Completions command](https://github.com/tauri-apps/tauri/blob/tauri-cli-v2.12.6/crates/tauri-cli/src/completions.rs)

The 2.12.4 and 2.12.6 source tags have identical `packages/cli/index.js`, `packages/cli/main.js` and `packages/cli/src/lib.rs` blobs. The two linked issues remain open and concern Android initialization on Windows and a Node 26 native abort on Linux. No resolving change has been identified. [Tag comparison](https://github.com/tauri-apps/tauri/compare/tauri-cli-v2.12.4...tauri-cli-v2.12.6) · [Issue #14472](https://github.com/tauri-apps/tauri/issues/14472) · [Issue #16366](https://github.com/tauri-apps/tauri/issues/16366)

The [unguarded native callback fixture](tests/2.12.6/native-callbacks.test.mjs) checks the observable promise handlers on success and failure. Run it from the frozen web profile with Bun's per-case timeout set to 120000 ms.

The refreshed Windows x64 profiles ran CLI 2.12.6 on both Bun 1.4.5 and 1.4.2. On each runtime the guard completed all 160 CLI version invocations, preserved the invalid-option failure and released its handle after delayed callback success and rejection. The unguarded completions test also settled all 160 promises, wrote the output, and observed a real write rejection on each runtime. Packaged-build acceptance and identification of a resolving upstream change remain open. [Guarded checks](adapters/native-lifetime.test.mjs) · [Unguarded checks](tests/2.12.6/native-callbacks.test.mjs)

## 2026-11-28

Published CLI 2.12.6 again completed 160 guarded version launches and 160 unguarded completions on each of Bun 1.4.5 and Bun 1.4.2 in the refreshed Windows x64 profiles. Both observed the genuine write rejection, and the guarded fixture also preserved the invalid-option error and released the delayed callback handle. Packaged application acceptance and the upstream change resolving the original intermittent failure remain open. [Unguarded fixture](tests/2.12.6/native-callbacks.test.mjs) · [Guarded fixture](adapters/native-lifetime.test.mjs)

## 2026-12-03

The Windows x64 profile selected CLI 2.13.0. Both Bun 1.4.5 and Bun 1.4.2 completed 160 unguarded callback launches, delivered the genuine write rejection, and wrote the expected completion file. The guarded fixture passed 160 CLI launches plus callback success, rejection and handle cleanup on each runtime. The adapter remains available pending identification of the original upstream repair and packaged application acceptance. [Published CLI](https://registry.npmjs.org/@tauri-apps%2fcli/2.13.0) · [2.13.0 regression](tests/2.13.0/native-callbacks.test.mjs)

## 2026-12-14

With CLI 2.13.1 on Windows x64, Bun 1.4.5 and 1.4.2 each completed 160 unguarded launches and 160 guarded launches. Both fixtures observed the expected completion file and genuine rejection. The lifetime test also verified cleanup for both outcomes. The adapter remains available until the upstream repair is identified and an unguarded packaged build passes. [Release](https://registry.npmjs.org/@tauri-apps%2fcli/2.13.1) · [Callback fixture](tests/2.13.1/native-callbacks.test.mjs)

## 2026-12-18

Both Windows x64 CLI 2.13.1 callback fixtures passed all 160 launches, rejection and cleanup on each of Bun 1.4.5 and 1.4.2. The scoped retention adapter still awaits an identified upstream repair and unguarded acceptance in a packaged build. [Fixture](tests/2.13.1/native-callbacks.test.mjs)

## 2026-12-22

Both Windows x64 CLI 2.13.1 callback fixtures passed all 160 launches, rejection and cleanup under each of Bun 1.5.0 and 1.4.2. The scoped retention adapter still awaits an identified upstream repair and unguarded acceptance in a packaged build. [Unguarded test](tests/2.13.1/native-callbacks.test.mjs)
