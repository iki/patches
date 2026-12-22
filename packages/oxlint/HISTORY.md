# Oxlint history

No local source patch is retired. The current 1.91.0 immutability regression is an unmodified-release hold, not a fork or package patch. The recorded containing 1.92.0 release still requires the actual consumer's eligibility policy and unsuppressed lint/regressions before its hold is retired.

On 2026-11-20, three frozen Windows x64 installs ran the original TypeScript reproduction with matching plugins and `oxlint --type-aware -c .oxlintrc.json -f unix repro.ts`. On 1.90.0 and 1.94.0 only the intentionally invalid render-scope write generated diagnostics, both on line 36. On 1.91.0 the two callback-local writes on lines 12 and 25 also generated false positives. The 1.94.0 install used oxlint-tsgolint 7.0.2007. The earlier pins used 7.0.2005. Full consuming-project lint and review remain the switch condition. [Original reproduction](https://github.com/oxc-project/oxc/issues/28401)

camc314's fix merged in #28820. shiroyasha9 closed the overlapping #28402 after it landed. A separate 1.94.0 report concerns captured locals in `useMemo`, with Boshen's proposal open at the time of review. [Merged fix](https://github.com/oxc-project/oxc/pull/28820) · [Earlier proposal](https://github.com/oxc-project/oxc/pull/28402#issuecomment-6692431255) · [Separate report](https://github.com/oxc-project/oxc/issues/29696) · [Proposed fix](https://github.com/oxc-project/oxc/pull/29766)

The [release verification on #28401](https://github.com/oxc-project/oxc/issues/28401#issuecomment-7037430105) records all three runs.

The refreshed Windows x64 web profile paired the held Oxlint and plugins 1.90.0 with oxlint-tsgolint 7.0.2007. On Bun 1.4.5 the same unsuppressed type-aware reproduction reported both intended diagnostics at line 36. Neither callback-local write produced a diagnostic. The package check passed with the newer type checker. The hold still requires the affected application's full lint and review checks. [Issue reproduction](https://github.com/oxc-project/oxc/issues/28401)

## 2026-11-28

On Windows x64, a frozen Aube 2.11.0 installation paired Oxlint and plugins 1.95.0 with oxlint-tsgolint 7.0.2009. Running `oxlint --type-aware -c .oxlintrc.json -f unix repro.ts` produced exactly the two expected diagnostics for the render-scope write on line 36. The callback-local assignments on lines 12 and 25 were clean. The 1.90.0 hold still requires the affected application's unsuppressed lint and review checks. [Original reproduction](https://github.com/oxc-project/oxc/issues/28401) · [Published release](https://registry.npmjs.org/oxlint/1.95.0)

## 2026-12-03

A frozen Windows x64 installation paired Oxlint 1.96.0 and plugins 1.96.0 with oxlint-tsgolint 7.0.2009 on Bun 1.4.5. Unsuppressed type-aware lint reproduced both intended render-scope diagnostics at line 36 and accepted the callback-local assignments on lines 12 and 25. The 1.90.0 control also passed. The separate memo-closure fix #30561 merged after the 1.96.0 release. The application’s lint and review checks remain the switch criteria. [Original issue](https://github.com/oxc-project/oxc/issues/28401) · [Separate closure fix](https://github.com/oxc-project/oxc/pull/30561) · [Release](https://registry.npmjs.org/oxlint/1.96.0)

## 2026-12-14

Oxlint and its plugins at 1.97.0 passed the original type-aware fixture on Windows x64 with Bun 1.4.5 and oxlint-tsgolint 7.0.2009. The callback-local writes on lines 12 and 25 stayed clean and the render-scope write on line 36 produced the two intended diagnostics. The held 1.90.0 control also passed. The 1.97.0 release contains the separate memo-closure repair. Adoption still requires unsuppressed type-aware lint and normal review checks in the affected application. [Original issue](https://github.com/oxc-project/oxc/issues/28401) · [Release and ancestry](UPSTREAM.md)

## 2026-12-18

On Windows x64 with Bun 1.4.5, the pinned Oxlint and plugins 1.90.0 and the isolated [1.98.0 release](https://registry.npmjs.org/oxlint/1.98.0) each ran the unsuppressed type-aware reproduction with [oxlint-tsgolint 7.1.2000](https://registry.npmjs.org/oxlint-tsgolint/7.1.2000). Both left the callback-local writes on lines 12 and 25 clean and reported the two intended immutability errors on line 36. Keep 1.90.0 until the affected project passes its complete type-aware lint and review checks. [Upstream reproduction](https://github.com/oxc-project/oxc/issues/28401#issuecomment-7037430105)

## 2026-12-22

With Bun 1.5.0 on Windows x64, the held 1.90.0 pair and isolated [Oxlint 1.99.0](https://registry.npmjs.org/oxlint/1.99.0) with matching plugins each ran the unsuppressed type-aware fixture using oxlint-tsgolint 7.1.2000. Both left callback-local writes on lines 12 and 25 clean. The two intended immutability diagnostics pointed to line 36. Keep 1.90.0 until the affected project passes its complete type-aware lint and review checks. [Original reproduction](https://github.com/oxc-project/oxc/issues/28401#issuecomment-7037430105)

The same fixture on Bun 1.5.0 with Oxlint and plugins 1.91.0 and oxlint-tsgolint 7.0.2005 reproduced both false positives on lines 12 and 25 alongside the two intended diagnostics on line 36.
