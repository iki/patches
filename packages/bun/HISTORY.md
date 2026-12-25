# Bun and Undici history

No dispatcher workaround has been retired. Recorded transitions were Undici 8.12.1/Wrangler 4.151.0 → 8.12.2/4.151.1 → 8.12.3/4.153.0 → 8.12.4/4.158.0. Matching Miniflare pins moved from 5.20261012.1-beta through 5.20261023.0-beta to 5.20261104.0-beta. These package upgrades did not resolve Bun's dispatcher defects; installed-package resolution and global-fetch routing remain separate fixes.

The source observations include loopback rejection of the unpatched shim/global-fetch paths and successful installed Undici dispatch. They are dated evidence, not fresh validation by catalog curation. See the related [Workers SDK history](../workers-sdk/HISTORY.md).

## November 20, 2026

The two prerequisites passed separately with Undici 8.13.0 and Bun 1.4.2 on Windows x64, in both the pristine and patched Wrangler 4.165.0 installations. The resolution test loaded a working installed Pool without changing global fetch. In the dispatcher test the native request reached loopback, and the adapted request consumed the mock expectation. The corresponding Wrangler and Miniflare versions were 4.165.0 and 5.20261118.0-beta. [Wrangler regression](../workers-sdk/HISTORY.md)

robobun closed the installed-first resolution proposal unmerged on November 17 because it conflicted with main. Bun 1.4.5 still maps the bare specifier to its built-in Undici module. The separate built-in dispatcher proposal and the installed-package resolution request remain open. [Closure](https://github.com/oven-sh/bun/pull/36102#issuecomment-6943950827) · [1.4.5 resolver](https://github.com/oven-sh/bun/blob/a7733435cf40429e3b35c36072769df2052b80f1/src/resolve_builtins/HardcodedModule.rs#L300) · [Dispatcher PR](https://github.com/oven-sh/bun/pull/39250) · [Resolution request](https://github.com/oven-sh/bun/issues/17799)

On released Bun 1.4.5 (`a7733435cf40429e3b35c36072769df2052b80f1`) with Undici 8.13.0 on Windows x64, native resolution returned `undici`. The bare Pool lacked `dispatch`, `close` and `destroy`. Loading the installed entry supplied all three methods and its Pool returned HTTP 200 on loopback. Native global fetch reached the loopback server despite receiving a network-disabled MockAgent. The installed fetch consumed the mock responses, all expectations were satisfied, and both resources closed. Both adapters remain active. [Bun release](https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5) · [Pool lifecycle issue](https://github.com/oven-sh/bun/issues/39247) · [Published 1.4.5 results](https://github.com/oven-sh/bun/issues/39247#issuecomment-7037359402)

The refreshed web profile ran each adapter in a fresh Bun 1.4.5 process with Undici 8.13.0 on Windows x64. The installed Pool returned HTTP 200 without replacing global fetch. In the separate routing check, native fetch reached loopback and the adapter consumed the MockAgent expectation. Both checks also passed on Bun 1.4.2 with Undici 8.12.4 in the mobile profile. For the 1.4.5 run, staged copies of the two historical fixtures asserted exactly 1.4.5 in place of 1.4.2. All behavioral assertions and adapter bytes matched catalog commit `47c3847e721696b03500931f94917f12870a005f`. [Pool fixture](../workers-sdk/adapters/bun-undici-resolution.test.mjs) · [Routing fixture](../workers-sdk/adapters/bun-dispatcher-fetch.test.mjs)

## 2026-11-28

On Windows x64 with Bun 1.4.5, the frozen web profile selected Undici 8.14.0 alongside Wrangler 4.169.0. The built-in Pool lacked `dispatch`. The installed Pool returned HTTP 200 and closed while preserving the native fetch identity. Native global fetch reached the loopback server despite the network-disabled MockAgent. The scoped adapter consumed the mock reply and exhausted its expectation. The two controls ran in separate Bun processes with the historical fixture's runtime assertion set to exactly 1.4.5. Both existing adapters remain required. [Published Undici](https://registry.npmjs.org/undici/8.14.0) · [Worker integration](../workers-sdk/HISTORY.md#2026-11-28)

## 2026-12-03

The frozen web Worker fixture used Bun 1.4.5, Undici 8.14.0, Wrangler 4.171.0 and Miniflare 5.20261201.0-beta. The installed Pool and dispatcher identity, loopback and cleanup tests passed. The historical Wrangler 4.158.0 profile passed the corresponding controls with Bun 1.4.2 and Undici 8.12.4. [Wrangler regression](../workers-sdk/HISTORY.md#2026-12-03)

## 2026-12-14

Wrangler 4.173.1 and Miniflare 5.20261208.1 declare Undici 8.13.1. On Windows x64 with Bun 1.4.5, the project’s direct Undici 8.14.1 passed the standalone Pool and dispatcher tests. With the earlier resolver, the patched Worker HTTP request still timed out in three runs. Substituting 8.14.0 also timed out. After Pete Bacon Darwin’s [transport change](https://github.com/cloudflare/workers-sdk/pull/17250), Miniflare recovers the dispatcher from a request only if the constructor belongs to its own Undici installation. The direct copy failed that identity check.

The [versioned resolver](../workers-sdk/adapters/4.173.1/bun-undici-resolution.mjs) follows Wrangler to Miniflare’s physical installation. The [dispatcher identity test](../workers-sdk/adapters/4.173.1/bun-undici-resolution.test.mjs) verified the mismatched direct copy, the matching constructor, the exact dispatcher and a network-disabled mock response. The Pool and loopback tests also passed. Native global fetch still reached the origin despite the supplied dispatcher. The scoped fetch consumed the expectation. The mobile profile retained the project-level resolver with Bun 1.4.2 and Undici 8.12.4. [Signed resolver](https://github.com/iki/workers-sdk/commit/39133c31176399c286f5bf1853ecc42a99d13d7b) · [Worker results](../workers-sdk/HISTORY.md#2026-12-14)

## 2026-12-18

Bun 1.4.5 on Windows x64 still exposed an incomplete bare Pool and native fetch contacted the loopback origin despite the dispatcher. The existing resolver followed Wrangler 4.176.0 to Miniflare 5.20261216.0 and used its Undici 8.13.1. The [constructor test](../workers-sdk/tests/4.176.0/bun-undici-resolution.test.mjs) distinguished a Request built by 8.14.1 from the transport’s Request and verified the dispatcher and mock response. The Pool and scoped fetch controls passed. Mobile passed with the original resolver under Bun 1.4.2.

[PR #50411](https://github.com/oven-sh/bun/pull/50411) and [PR #48985](https://github.com/oven-sh/bun/pull/48985) closed without merging. [PR #50858](https://github.com/oven-sh/bun/pull/50858) is open and on hold. Retest both installed-package resolution and native dispatcher handling independently on the next release.

## 2026-12-22

[Bun 1.5.0](https://github.com/oven-sh/bun/releases/tag/bun-v1.5.0) on Windows x64 still exposed an incomplete bare Pool and native fetch contacted the loopback origin despite the supplied dispatcher. The existing resolver followed Wrangler 4.176.2 to Miniflare 5.20261217.1 and used its Undici 8.13.1. The [constructor test](../workers-sdk/tests/4.176.2/bun-undici-resolution.test.mjs) distinguished a Request built by 8.14.1 from the transport’s Request and verified the dispatcher and mock response. Pool and scoped fetch checks passed. The mobile profile passed using the original resolver under Bun 1.4.2.

[PR #50858](https://github.com/oven-sh/bun/pull/50858) remained on hold. Retest installed-package resolution and native dispatcher handling independently on the next release.

## 2026-12-25

With [Wrangler 4.177.0](../workers-sdk/HISTORY.md#2026-12-25) on Windows x64, the [request test](../workers-sdk/tests/4.177.0/bun-undici-resolution.test.mjs) confirmed that Miniflare 5.20261217.1 reads the dispatcher from its own Undici 8.13.1 Request. The direct 8.14.1 constructor is distinct. The 4.173.1 resolver passed in both frozen installations on Bun 1.5.0. Keep resolution and global fetch as separate prerequisites until native dispatch and the local Worker both pass without them.
