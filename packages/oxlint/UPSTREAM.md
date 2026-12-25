# Upstream and fork references

Reviewed December 25, 2026. PR #28820 merged and resolved #28401. PR #28402 closed unmerged. Boshen's #30561 merged on December 1 at `7a2090f5a6e51ad0e34b2efddf36fc3a5c8f9e2c`, closing the separate `useMemo` closure report #29696. It builds on [#29766](https://github.com/oxc-project/oxc/pull/29766), which closed unmerged on December 21. The merge is 21 commits after the Oxlint 1.96.0 tag. [Original fix](https://github.com/oxc-project/oxc/pull/28820) · [Merged memo-closure fix and tests](https://github.com/oxc-project/oxc/pull/30561) · [Release comparison](https://github.com/oxc-project/oxc/compare/oxlint_v1.96.0...7a2090f5a6e51ad0e34b2efddf36fc3a5c8f9e2c)

The Oxlint 1.97.0 tag includes #30561. Boshen [moved ceolinwill's captured-ref report](https://github.com/oxc-project/oxc/issues/31223#issuecomment-7987350800) to [react/compiler #39](https://github.com/react/compiler/issues/39), where the `react/memo-dependencies` issue remains open. The catalog regression checks `react/immutability` separately. [Release](https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.97.0) · [Release ancestry](https://github.com/oxc-project/oxc/compare/7a2090f5a6e51ad0e34b2efddf36fc3a5c8f9e2c...oxlint_v1.97.0) · [Issue #31223](https://github.com/oxc-project/oxc/issues/31223)

On December 23, Boshen [moved csantos-nydig’s report](https://github.com/oxc-project/oxc/issues/31921#issuecomment-7987360238) about the location of the escaping-function diagnostic to [react/compiler #44](https://github.com/react/compiler/issues/44). That issue remains open. Boshen [closed #31924 without merging it](https://github.com/oxc-project/oxc/pull/31924#issuecomment-7987373195). Its [proposed snapshot](https://github.com/oxc-project/oxc/blob/f089590cefaaff2735909142429c2e82cc924590/apps/oxlint/test/fixtures/react_immutability_callback_locals/output.snap.md#L4-L17) moved one diagnostic to the callback passed to `useEffect` while still rejecting the render-scope mutation. Continue checking the location separately from the rule’s treatment of callback-local writes.

- https://github.com/oxc-project/oxc/issues/28401
- https://github.com/oxc-project/oxc/pull/28402#issuecomment-6692431255
- https://github.com/oxc-project/oxc/issues/29696
- https://github.com/oxc-project/oxc/pull/29766
- https://github.com/oxc-project/oxc/pull/28820
- https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.92.0
- https://github.com/oxc-project/oxc/issues/28401#issuecomment-7037430105
- https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.98.0
- https://github.com/oxc-project/oxc/releases/tag/oxlint_v1.99.0
