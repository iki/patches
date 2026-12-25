# Upstream and fork references

Reviewed December 25, 2026. Workers SDK #15717 is closed after #15846 merged with an explicit Bun rejection. Miniflare #16644 remains open. Its proposed bundler change #16645 closed unmerged. The upstream policy and maintainer review still apply. The runtime prerequisite and prior package fork branches resolve to their recorded commits. The 4.173.1 guard and resolver branches each start from `8ec5f3dd6ed1492198b961ce5ebe51b269fecb86`. Pete Bacon Darwin’s [Undici v8 change](https://github.com/cloudflare/workers-sdk/pull/17250) introduced the request-constructor check used by Miniflare. On December 16, robobun [closed the installed-package proposal](https://github.com/oven-sh/bun/pull/50411#issuecomment-7783903655) in favor of [alii’s built-in dispatcher proposal](https://github.com/oven-sh/bun/pull/50858). [Miniflare routing](https://github.com/oven-sh/bun/issues/50395) remains open. Wrangler’s explicit guard and the global fetch check remain independent prerequisites. See the [package record](README.md) for the versioned distribution patch and local results.

Wrangler 4.176.2 retains the [explicit Bun check in the proxy](https://github.com/cloudflare/workers-sdk/blob/9edc37d27941d2fc636460dcff62e56f2580cd38/packages/wrangler/src/api/startDevWorker/ProxyController.ts#L129-L130). The [transport](https://github.com/cloudflare/workers-sdk/blob/9edc37d27941d2fc636460dcff62e56f2580cd38/packages/workers-utils/src/http-transport.ts#L20-L26) still checks `input instanceof Request` before reading the dispatcher. Verify constructor identity across the installed copies of Undici.

[Wrangler 4.177.0](https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.177.0) retains the [Bun rejection](https://github.com/cloudflare/workers-sdk/blob/5ef4788da6772ffaf71be38a9f3726126803e417/packages/wrangler/src/api/startDevWorker/ProxyController.ts#L126-L130) and the [request-constructor check](https://github.com/cloudflare/workers-sdk/blob/5ef4788da6772ffaf71be38a9f3726126803e417/packages/workers-utils/src/http-transport.ts#L20-L26). [Miniflare 5.20261217.1](https://github.com/cloudflare/workers-sdk/blob/5ef4788da6772ffaf71be38a9f3726126803e417/packages/miniflare/package.json#L1-L4) still uses [Undici 8.13.1](https://github.com/cloudflare/workers-sdk/blob/5ef4788da6772ffaf71be38a9f3726126803e417/pnpm-workspace.yaml#L159).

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

- https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.165.0
- https://github.com/cloudflare/workers-sdk/commit/5b44e5e2f9df23b38b17903d6f4194919042828e
- https://github.com/iki/workers-sdk/tree/codex/bun-local-fetch-capability-4.165.0
- https://github.com/iki/workers-sdk/commit/8a26b5b15b17a2e4fd05722994ebe9269b855588
- https://github.com/iki/workers-sdk/blob/8a26b5b15b17a2e4fd05722994ebe9269b855588/downstream/VERIFIED-BUN-FETCH.md
- https://github.com/cloudflare/workers-sdk/issues/15717#issuecomment-7037361124
- https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.169.0
- https://github.com/cloudflare/workers-sdk/commit/370ea36c3b25414b7ee521238db8cbd54e19e522
- https://github.com/iki/workers-sdk/commit/e7478dea71b0a0240aa6888099fec83d8b418198
- https://github.com/iki/workers-sdk/tree/codex/bun-local-fetch-capability-4.169.0
- https://github.com/iki/workers-sdk/blob/e7478dea71b0a0240aa6888099fec83d8b418198/downstream/VERIFIED-BUN-FETCH.md
- https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.171.0
- https://github.com/cloudflare/workers-sdk/commit/c7e9f2586e3f30cdcca9d575d9b18d5f7157577b
- https://github.com/iki/workers-sdk/commit/dac38ed81d9332b9cd219ebf6213369a80b18c1b
- https://github.com/iki/workers-sdk/blob/dac38ed81d9332b9cd219ebf6213369a80b18c1b/downstream/VERIFIED-BUN-FETCH.md
- https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.173.1
- https://github.com/cloudflare/workers-sdk/commit/8ec5f3dd6ed1492198b961ce5ebe51b269fecb86
- https://github.com/iki/workers-sdk/tree/codex/bun-local-fetch-capability-4.173.1
- https://github.com/iki/workers-sdk/commit/c4b7920bf128eb985ba2743b68c143c7908c3b8e
- https://github.com/iki/workers-sdk/blob/c4b7920bf128eb985ba2743b68c143c7908c3b8e/downstream/VERIFIED-BUN-FETCH.md
- https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.176.0
- https://github.com/cloudflare/workers-sdk/commit/c813f6802038f4d89d971f2dbeb2458b5db4f09f
- https://github.com/cloudflare/workers-sdk/releases/tag/miniflare%405.20261216.0
- https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.176.2
- https://github.com/cloudflare/workers-sdk/commit/9edc37d27941d2fc636460dcff62e56f2580cd38
- https://github.com/cloudflare/workers-sdk/releases/tag/miniflare%405.20261217.1
