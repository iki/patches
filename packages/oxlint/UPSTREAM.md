# Upstream and fork references

Reviewed December 22, 2026. PR #28820 merged and resolved #28401. PR #28402 closed unmerged. Boshen's #30561 merged on December 1 at `7a2090f5a6e51ad0e34b2efddf36fc3a5c8f9e2c`, closing the separate `useMemo` closure report #29696. It builds on [#29766](https://github.com/oxc-project/oxc/pull/29766), which closed unmerged on December 21. The merge is 21 commits after the Oxlint 1.96.0 tag. [Original fix](https://github.com/oxc-project/oxc/pull/28820) · [Merged memo-closure fix and tests](https://github.com/oxc-project/oxc/pull/30561) · [Release comparison](https://github.com/oxc-project/oxc/compare/oxlint_v1.96.0...7a2090f5a6e51ad0e34b2efddf36fc3a5c8f9e2c)

The Oxlint 1.97.0 tag includes #30561. ceolinwill's open report about a captured ref in 1.97.0 concerns `react/memo-dependencies`. The catalog regression checks `react/immutability` separately. [Release](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.97.0) · [Release ancestry](https://github.com/oxc-project/oxc/compare/7a2090f5a6e51ad0e34b2efddf36fc3a5c8f9e2c...oxlint_v1.97.0) · [Issue #31223](https://github.com/oxc-project/oxc/issues/31223)

csantos-nydig’s [report #31921](https://github.com/oxc-project/oxc/issues/31921) concerns where Oxlint places the error for a function that escapes. In [open PR #31924](https://github.com/oxc-project/oxc/pull/31924), the [callback-local snapshot](https://github.com/oxc-project/oxc/blob/f089590cefaaff2735909142429c2e82cc924590/apps/oxlint/test/fixtures/react_immutability_callback_locals/output.snap.md#L4-L17) still rejects the render-scope mutation. Its primary span moves from the assignment to the callback passed to `useEffect`. Check the span separately from the rule’s treatment of callback-local writes when testing a release that includes this change.

- https://github.com/oxc-project/oxc/issues/28401
- https://github.com/oxc-project/oxc/pull/28402#issuecomment-6692431255
- https://github.com/oxc-project/oxc/issues/29696
- https://github.com/oxc-project/oxc/pull/29766
- https://github.com/oxc-project/oxc/pull/28820
- https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.92.0
- https://github.com/oxc-project/oxc/issues/28401#issuecomment-7037430105
- https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.98.0
- https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.99.0
