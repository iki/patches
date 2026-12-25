# Portless

Related packages: portless, bun. [History](HISTORY.md) · [Upstream references](UPSTREAM.md).

On December 25, 2026, unpatched Portless 0.19.0 passed the generated-certificate regression on Bun 1.5.0 for Windows x64. Bun 1.4.2 failed the first nested hostname check. The installable bundles target 0.15.12 and 0.16.0 on Bun 1.4.2. [Published release](https://github.com/vercel-labs/portless/releases/tag/v0.19.0) · [Previous run](HISTORY.md#2026-12-22)

## portless-bun-tls

Registered local HTTPS names fail when Bun cannot use the Node TLS-context path. The patch supplies Bun certificate contexts and refresh handling while retaining certificate verification and connection cleanup.

- Kind: package-patch. Packages: portless 0.16.0, 0.15.12. Runtime: Bun 1.4.2.
- Prerequisites: none.
- Upstream closed issue #469 and PR #470 after PR #626 documented Bun 1.4.4 as the minimum supported version. The 0.19.0 release includes the issuer change and documents this minimum for HTTPS. The earlier PR head remains available at `0c0ff893a5a481d3d1b53d0b4766e32cd35dd5e3`. [Maintainer’s explanation](https://github.com/vercel-labs/portless/pull/470#issuecomment-7230713835) · [Merged issuer and minimum-version change](https://github.com/vercel-labs/portless/pull/626)
- Reusable fork: [codex/bun-tls-0.16.0](https://github.com/iki/portless/tree/codex/bun-tls-0.16.0), head [8addb4a2bca1488a35f44338938f84bd410bff99](https://github.com/iki/portless/commit/8addb4a2bca1488a35f44338938f84bd410bff99), comparison base d6326eff87e3f377050cfb8b8aaeba07e5378564.
- Artifacts: [patches/portless/0.16.0/bun-tls-contexts.patch](../../patches/portless/0.16.0/bun-tls-contexts.patch), [patches/portless@0.16.0.patch](../../patches/portless@0.16.0.patch), [patches/portless/0.15.12/bun-tls-contexts.patch](../../patches/portless/0.15.12/bun-tls-contexts.patch), [patches/portless@0.15.12.patch](../../patches/portless@0.15.12.patch), [packages/portless/tests/verify-package.mjs](../../packages/portless/tests/verify-package.mjs).
- Regression evidence: [packages/portless/tests/verify-package.mjs](../../packages/portless/tests/verify-package.mjs), [0.19.0 release issuer](tests/0.19.0/verify-native.mjs), [packages/portless/README.md](../../packages/portless/README.md).

Two distinct package series are retained. The portable package verifier targets 0.16.0 and requires Bun 1.4.2 and OpenSSL. HTTP/1.1 only; unregistered TLS names and plain HTTP on the TLS port are unsupported. Bun HTTPS rejects loopbackOnly before allocation. The source-record Node run had 15 matching baseline CLI failures and frozen upstream installation had trust-downgrade blockers. No new full upstream or consumer acceptance is claimed.

Removal: An unpatched published Portless or Bun release passes verified certificates, registered names, refresh/retry, pooling/cleanup and loopback-only rejection.

## Portless 0.18.1 on Windows x64

On Bun 1.4.2 the first nested hostname failed certificate verification with `ERR_TLS_CERT_ALTNAME_INVALID`. On Bun 1.4.5 the unpatched npm package served verified certificates for a nested name and a newly registered name using the release's own SNI callback. A certificate-selection failure left the existing route available, the next request retried successfully, and closing the loopback-only proxy released its pooled backend connection. The [fixture and run instructions](HISTORY.md) cover this runtime comparison.

The next Windows release comparison appears below. For Bun 1.4.2, keep the exact historical selector until the new pairing passes the original regression, including its access restrictions. The candidate fallback still requires evidence for the [generated-certificate handshake policy](https://github.com/vercel-labs/portless/pull/497). Application acceptance and confirmation on macOS arm64 remain open.

## Portless 0.19.0 on Windows x64

The web profile selects unpatched 0.19.0 with Bun 1.5.0. Its published proxy and release `CertIssuer` served verified TLS for a nested name and a newly registered name. An unregistered name under the configured TLD completed a verified handshake and returned HTTP 404. The issuer rejected a name outside the configured TLDs. The registered route recovered after a certificate-selection error, reused the backend connection, and released it on close. [Fixture](tests/0.19.0/verify-native.mjs) · [Run instructions](HISTORY.md#2026-12-22)

Bun 1.4.2 still failed the first hostname check. The mobile profile retains 0.15.12 and its patch. Reassess the historical selectors when the consuming runtime meets the upstream minimum and the application verifies its own generated certificates, route changes and cleanup. Application acceptance, macOS arm64 and HTTP/2 requests remain unverified. [Upstream runtime requirement](https://github.com/vercel-labs/portless/blob/c67c4220f8e0442144f8f52470b79ed675e16d31/README.md)
