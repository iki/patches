# color-space history

## 2026-11-20

The public npm latest tag selected 3.6.0. On Windows x64, Bun 1.4.5 and Aube 2.10.1 stopped the three-member workspace solve with exit 23 and `ERR_AUBE_TRUST_DOWNGRADE`. Aube found a provenance attestation for 3.0.0 and reported no trust evidence for 3.6.0. The public npm metadata includes an attestation URL for 3.5.0 and omits that field for 3.6.0. Restoring the existing 3.5.0 pin let the same workspace resolve and install frozen. Keep 3.5.0 until a candidate passes both checks with the default policy. [Published release](https://registry.npmjs.org/color-space/3.6.0) · [Upstream](https://github.com/colorjs/color-space)

## 2026-11-28

Aube 2.11.0 rejected the current 3.6.0 release with `ERR_AUBE_TRUST_DOWNGRADE` in a clean single-package solve on Windows x64. The npm metadata still omits an attestation for that release. The full workspace installed frozen with 3.5.0 under the default policy. [Registry metadata](https://registry.npmjs.org/color-space/3.6.0)

## 2026-12-03

Aube 2.11.2 again rejected color-space 3.6.0 with `ERR_AUBE_TRUST_DOWNGRADE` during the default lockfile solve. The web profile kept 3.5.0 and passed frozen installation. Retry a newer publication under the same provenance policy. [Published metadata](https://registry.npmjs.org/color-space/3.6.0)

## 2026-12-14

Aube 2.11.3 rejected npm’s latest color-space 3.6.0 with `ERR_AUBE_TRUST_DOWNGRADE` during an isolated lock solve on Windows x64. The frozen web profile installed 3.5.0 with the default trust policy. Keep that pin until a published release passes both checks. [Package metadata](https://registry.npmjs.org/color-space/3.6.0)

## 2026-12-18

A fresh [Aube 2.12.1](https://github.com/aubepkg/aube/releases/tag/v2.12.1) solve with lifecycle scripts disabled rejected [color-space 3.6.0](https://registry.npmjs.org/color-space/3.6.0) with `ERR_AUBE_TRUST_DOWNGRADE`. Both frozen workspaces installed 3.5.0. Keep the web pin until the default provenance policy accepts a newer release and the workspace passes a fresh solve and frozen install.

## 2026-12-22

A fresh solve under [Aube 2.13.0](https://github.com/aubepkg/aube/releases/tag/v2.13.0) rejected [3.6.0](https://registry.npmjs.org/color-space/3.6.0) with `ERR_AUBE_TRUST_DOWNGRADE`. The unmodified default policy accepted 3.5.0 in both frozen installs on Windows x64. Keep that pin until a newer version passes both the default trust check and the complete workspace install.
