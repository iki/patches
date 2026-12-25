# Upstream and fork references

Reviewed December 25, 2026. Bun #36098 and #42084 closed as duplicates. The resolution request #17799 and shim issues #38840, #39247 and #48972 remain open. PR #27338 remains open. PRs #36102, #38855 and #39250 closed unmerged as stale. Conflicts blocked the `connect.lookup` proposal on December 1 and the dispatcher proposal on December 4. The 2024 discussion #14859 is closed and answered. [Closure of #38855](https://github.com/oven-sh/bun/pull/38855#issuecomment-7303191615) · [Closure of #39250](https://github.com/oven-sh/bun/pull/39250#issuecomment-7420812011)

Jarred Sumner removed the Undici dispatcher implementation before merging the HTTP consolidation on December 4. At the merge commit, the shim still delegates fetch to `Bun.fetch` and defines empty `Dispatcher` and `Agent` classes. [PR #46528](https://github.com/oven-sh/bun/pull/46528) · [Fetch binding](https://github.com/oven-sh/bun/blob/062de205ce8d7295465bb47633d6ee0c28aaf318/src/js/thirdparty/undici.ts#L9) · [Dispatcher classes](https://github.com/oven-sh/bun/blob/062de205ce8d7295465bb47633d6ee0c28aaf318/src/js/thirdparty/undici.ts#L313-L317)

7heMech reproduced the Miniflare routing failure on Linux x64 with Bun 1.4.5 and 1.4.6-canary.1+fdefac451 in [#50395](https://github.com/oven-sh/bun/issues/50395). On December 16, robobun [closed #50411](https://github.com/oven-sh/bun/pull/50411#issuecomment-7783903655) without merging its change to prefer installed Undici packages. On December 18, robobun also [closed #48985](https://github.com/oven-sh/bun/pull/48985#issuecomment-7834363269) without merging its shim exports. Both closures point to [alii’s PR #50858](https://github.com/oven-sh/bun/pull/50858). Issues #50395 and #48972 remain open.

[Bun 1.5.0](https://github.com/oven-sh/bun/releases/tag/bun-v1.5.0) still maps the bare `undici` specifier to a built-in module. Its shim binds fetch to `Bun.fetch` and leaves `Dispatcher` empty. The `Pool` class has a stub `request()` method. [Resolution](https://github.com/oven-sh/bun/blob/9749a871ac9f4fec0bc51eea60116890314e5e37/src/resolve_builtins/HardcodedModule.rs#L303) · [Fetch binding](https://github.com/oven-sh/bun/blob/9749a871ac9f4fec0bc51eea60116890314e5e37/src/js/thirdparty/undici.ts#L9) · [Dispatcher and Pool](https://github.com/oven-sh/bun/blob/9749a871ac9f4fec0bc51eea60116890314e5e37/src/js/thirdparty/undici.ts#L313-L317)

PR #50858 is on hold. It implements dispatchers in the built-in module and tests `Pool`, `Dispatcher1Wrapper`, `MockAgent` and global fetch. Installed-package resolution remains a separate check. [Dispatcher tests](https://github.com/oven-sh/bun/blob/b5dd18362cd71b196ff07c843d44715e861ee45c/test/js/first_party/undici/undici.test.ts#L1032-L1054) · [Global fetch tests](https://github.com/oven-sh/bun/blob/b5dd18362cd71b196ff07c843d44715e861ee45c/test/js/web/fetch/fetch-dispatcher.test.ts#L638-L650)

[dylan-conway’s PR #50951](https://github.com/oven-sh/bun/pull/50951) handles DNS lookup and proxy routing. Its [tests for custom dispatchers](https://github.com/oven-sh/bun/blob/5e3b139ab60868d5baca706614b476e2203fd8d5/test/js/first_party/undici/undici.test.ts#L2021-L2046) expect a warning when Bun ignores `dispatch()`. The [package regression](README.md) requires the dispatcher to handle the request.

On December 25, thescientist13 reported the [missing Pool methods with Miniflare on Bun 1.5.0](https://github.com/oven-sh/bun/issues/39247#issuecomment-8057792254) and the [ignored dispatcher affecting `connect.lookup`](https://github.com/oven-sh/bun/issues/38840#issuecomment-8057780948) on the same release. Test custom dispatch and connection lookup independently.

- https://github.com/cloudflare/workers-sdk/issues/15717
- https://github.com/cloudflare/workers-sdk/issues/15717#issuecomment-6451763734
- https://github.com/cloudflare/workers-sdk/issues/15717#issuecomment-6453015355
- https://github.com/cloudflare/workers-sdk/issues/15717#issuecomment-6467712424
- https://github.com/cloudflare/workers-sdk/issues/15717#issuecomment-6685718214
- https://github.com/cloudflare/workers-sdk/issues/16644
- https://github.com/cloudflare/workers-sdk/pull/15846
- https://github.com/cloudflare/workers-sdk/pull/15846#pullrequestreview-5573853511
- https://github.com/cloudflare/workers-sdk/pull/16645
- https://github.com/cloudflare/workers-sdk/pull/16645#discussion_r4440629290
- https://github.com/iki/workers-sdk/blob/1c0977d2f5485af9a65562f8fafeaa6b3a4124de/downstream/VERIFIED-BUN-FETCH.md
- https://github.com/iki/workers-sdk/blob/31806d8588cfe225f499474c90c42736733488ce/downstream/VERIFIED-BUN-FETCH.md
- https://github.com/iki/workers-sdk/blob/943d97d3b5d148d2ab9f88a2cc3f0bea21df18a4/downstream/DISPATCHER-FETCH.md
- https://github.com/iki/workers-sdk/blob/f2160e3f8dd97b388d98b247445f3951f7a91ab1/downstream/UNDICI-RESOLUTION.md
- https://github.com/iki/workers-sdk/commit/1c0977d2f5485af9a65562f8fafeaa6b3a4124de
- https://github.com/iki/workers-sdk/commit/31806d8588cfe225f499474c90c42736733488ce
- https://github.com/iki/workers-sdk/commit/943d97d3b5d148d2ab9f88a2cc3f0bea21df18a4
- https://github.com/iki/workers-sdk/commit/f2160e3f8dd97b388d98b247445f3951f7a91ab1
- https://github.com/iki/workers-sdk/tree/codex/bun-dispatcher-fetch
- https://github.com/iki/workers-sdk/tree/codex/bun-local-fetch-capability
- https://github.com/iki/workers-sdk/tree/codex/bun-undici-resolution
- https://github.com/oven-sh/bun
- https://github.com/oven-sh/bun/discussions/14859
- https://github.com/oven-sh/bun/issues/36098
- https://github.com/oven-sh/bun/issues/38840
- https://github.com/oven-sh/bun/issues/39247
- https://github.com/oven-sh/bun/issues/42084
- https://github.com/oven-sh/bun/pull/27338
- https://github.com/oven-sh/bun/pull/36102
- https://github.com/oven-sh/bun/pull/36102#issuecomment-6211599742
- https://github.com/oven-sh/bun/pull/38855
- https://github.com/oven-sh/bun/pull/39250
- https://github.com/oven-sh/bun/pull/39250#issuecomment-6211618949

- https://github.com/oven-sh/bun/issues/17799
- https://github.com/oven-sh/bun/issues/48972
- https://github.com/oven-sh/bun/pull/36102#issuecomment-6943950827
- https://github.com/oven-sh/bun/pull/48985
- https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5
- https://github.com/oven-sh/bun/blob/a7733435cf40429e3b35c36072769df2052b80f1/src/resolve_builtins/HardcodedModule.rs#L300
- https://github.com/oven-sh/bun/issues/39247#issuecomment-7037359402
- https://github.com/cloudflare/workers-sdk/pull/17250
- https://github.com/iki/workers-sdk/tree/codex/bun-undici-resolution-4.173.1
- https://github.com/iki/workers-sdk/commit/39133c31176399c286f5bf1853ecc42a99d13d7b
- https://github.com/iki/workers-sdk/blob/39133c31176399c286f5bf1853ecc42a99d13d7b/downstream/MINIFLARE-UNDICI.md
