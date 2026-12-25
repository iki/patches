# Upstream and fork references

Reviewed December 25, 2026. The config loader request #252 remains closed as not planned. PR #256 closed unmerged. PR #372 merged and resolved #207. Bun #27369 and draft PR #35690 remain open.

In #50349, 7heMech reported the missing `module.registerHooks` export with cf 1.0 on Bun 1.4.5. The follow-up acceptance case closed as not planned because cirospaciari's open compatibility PR already implements the hooks. At the reviewed head, Bun exposes the function when acting as Node. The upstream test still expects `undefined` under plain Bun. Check both invocation modes and cf's own loader guard before retiring the prebuilt path. [Issue #50349](https://github.com/oven-sh/bun/issues/50349) · [Closure of #50407](https://github.com/oven-sh/bun/issues/50407#issuecomment-7599954348) · [PR #50052](https://github.com/oven-sh/bun/pull/50052) · [Mode-specific tests](https://github.com/oven-sh/bun/blob/ff83d5566c30a5606821cf618bda13576f63a514/test/js/node/module/node-module-module.test.js#L1965-L1979)

jgb-solutions [reported the missing hook on Bun 1.5.0 for macOS arm64](https://github.com/oven-sh/bun/issues/27369#issuecomment-7855479608) and [identified the separate cf guard](https://github.com/cloudflare/cf/issues/252#issuecomment-7855604274). In [Config 1.3.1](https://github.com/cloudflare/workers-sdk/blob/9edc37d27941d2fc636460dcff62e56f2580cd38/packages/config/src/load.ts#L86-L105) the guard still rejects Bun before checking for `registerHooks`. The loader needs synchronous resolve and load hooks, import attributes, short-circuit handling and a fresh evaluation of the config’s import graph on reload.

The [cf 1.4.0 manifest](https://github.com/cloudflare/cf/blob/5daa0116490ebd7fa6b929a4d2b8ed26b94bfafd/packages/cli/package.json#L72-L73) permits compatible 1.x releases. Its [lockfile](https://github.com/cloudflare/cf/blob/5daa0116490ebd7fa6b929a4d2b8ed26b94bfafd/pnpm-lock.yaml#L270-L275) resolves Config 1.3.1 and Build Output Utils 1.0.5. On December 25, thescientist13 [reported that the hook was still unavailable on Bun 1.5.0](https://github.com/oven-sh/bun/issues/27369#issuecomment-8057661811).

- https://github.com/cloudflare/cf
- https://github.com/cloudflare/cf/issues/207
- https://github.com/cloudflare/cf/issues/252
- https://github.com/cloudflare/cf/issues/252#issuecomment-6211554367
- https://github.com/cloudflare/cf/issues/252#issuecomment-6290468148
- https://github.com/cloudflare/cf/issues/252#issuecomment-6453058952
- https://github.com/cloudflare/cf/pull/256
- https://github.com/cloudflare/cf/pull/372
- https://github.com/cloudflare/cf/pull/372#issuecomment-6685381465
- https://github.com/cloudflare/cf/releases/tag/cf%401.0.0-beta.27
- https://github.com/cloudflare/cf/releases/tag/cf%401.0.0-rc.2
- https://github.com/cloudflare/workers-sdk/tree/main/packages/config
- https://github.com/iki/cf/blob/6ce83dc92afba5f354002643c4260c6e59bb93b6/downstream/WORKER-ACTIVATION.md
- https://github.com/iki/cf/blob/b6c20a32e18f618adbbb05e3a3d300896bfd2a83/downstream/BUN-PREBUILT.md
- https://github.com/iki/cf/commit/6ce83dc92afba5f354002643c4260c6e59bb93b6
- https://github.com/iki/cf/commit/b6c20a32e18f618adbbb05e3a3d300896bfd2a83
- https://github.com/iki/cf/tree/codex/bun-prebuilt-config
- https://github.com/iki/cf/tree/codex/bun-prebuilt-config-1.0.0-rc.2
- https://github.com/iki/cf/commit/c8da7f85f82ba18dbd02e7037eb7e5dc6b2bcc95
- https://github.com/iki/cf/tree/codex/worker-activation-adapter
- https://github.com/oven-sh/bun/issues/27369
- https://github.com/oven-sh/bun/pull/35690
- https://github.com/cloudflare/cf/issues/252#issuecomment-7037363043
- https://github.com/cloudflare/cf/releases/tag/cf%401.0.0-rc.6
- https://github.com/cloudflare/cf/commit/60e23d356d6a0a4e1ede5bb9f60e5e761e51f443
- https://github.com/cloudflare/cf/releases/tag/cf%401.1.0
- https://github.com/cloudflare/cf/releases/tag/cf%401.3.0
- https://github.com/cloudflare/cf/releases/tag/cf%401.4.0
