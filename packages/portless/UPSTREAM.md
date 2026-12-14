# Upstream and fork references

Reviewed December 14, 2026. Portless 0.19.0 was released on December 2, 2026 at `c67c4220f8e0442144f8f52470b79ed675e16d31`. It includes lahfir and mliemm's certificate issuer from #626 and documents Bun 1.4.4 or newer for HTTPS. The merge closed #469. On November 28, lahfir closed iki's #470 unmerged, citing Bun's native SNI support. The previous 0.18.1 release predates the issuer change. [0.19.0 release](https://github.com/vercel-labs/portless/releases/tag/v0.19.0) · [Release ancestry](https://github.com/vercel-labs/portless/compare/e6996b56a26cdee0047f93bfbe141fa27cc9a9be...v0.19.0) · [Merged PR #626](https://github.com/vercel-labs/portless/pull/626) · [Maintainer’s explanation](https://github.com/vercel-labs/portless/pull/470#issuecomment-7230713835)

The earlier Windows subprocess fix shipped through lahfir's #502 with snomiao credited. The matching #428 closed unmerged and #222 is closed.

- https://registry.npmjs.org/portless/0.18.1
- https://github.com/vercel-labs/portless/releases/tag/v0.18.1
- https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5
- https://github.com/vercel-labs/portless/commit/6c8b988f98abfc60095d08041ffef789ef89cc83
- https://github.com/vercel-labs/portless/pull/497
- https://github.com/vercel-labs/portless/actions/runs/38118969619

- https://github.com/iki/portless/blob/8addb4a2bca1488a35f44338938f84bd410bff99/downstream/BUN-TLS.md
- https://github.com/iki/portless/blob/8addb4a2bca1488a35f44338938f84bd410bff99/downstream/portless-0.16.0-bun-tls.patch
- https://github.com/iki/portless/commit/5ffe9ead3435e672c7ca815ed1cc7d0c64ed25c5
- https://github.com/iki/portless/commit/8addb4a2bca1488a35f44338938f84bd410bff99
- https://github.com/iki/portless/tree/codex/bun-tls-0.16.0
- https://github.com/vercel-labs/portless
- https://github.com/vercel-labs/portless/issues/222
- https://github.com/vercel-labs/portless/issues/469
- https://github.com/vercel-labs/portless/pull/428
- https://github.com/vercel-labs/portless/pull/428#issuecomment-6211276661
- https://github.com/vercel-labs/portless/pull/428#issuecomment-6354051257
- https://github.com/vercel-labs/portless/pull/470
- https://github.com/vercel-labs/portless/pull/470/checks
- https://github.com/vercel-labs/portless/pull/470#issuecomment-6462653775
- https://github.com/vercel-labs/portless/pull/470#issuecomment-6688735738
- https://github.com/vercel-labs/portless/pull/470#issuecomment-7037428274
- https://github.com/vercel-labs/portless/pull/502
- https://github.com/vercel-labs/portless/pull/502#issuecomment-6451316490
- https://github.com/vercel-labs/portless/releases/tag/v0.15.11
- https://github.com/vercel-labs/portless/releases/tag/v0.15.12
- https://github.com/vercel-labs/portless/releases/tag/v0.16.0
- https://github.com/vercel-labs/portless/pull/626
- https://github.com/vercel-labs/portless/pull/470#issuecomment-7230713835
