# Reproduction environments

These inputs reproduce exact baselines for package investigations. The inventory
records the release policy and the versions observed in each environment.
An exact historical fixture and a newly solved release have distinct
evidence. The root catalog verifier keeps its dependency-free runtime.

## Tool setup

In this directory run `mise install` explicitly. The local configuration records
the tool versions, backend aliases and operating-system filters. Each Python
environment selects its interpreter with `.python-version`. Bun 1.5.0 and Aube 2.13.0 are the project defaults. Select Bun 1.4.2 explicitly for historical mobile regressions.

Direct launches select the physical executable for the named package and version.
Use the catalog's pinned tool launcher for Aube and Bun. For other tools resolve
the selected installation, verify the binary identity and version, and supply the
physical executable to child processes. Platform-only SDKs such as Xcode,
Android SDK components and browser binaries have separate setup and acceptance
requirements in the inventory.

The web profile selects [cf 1.4.0](https://github.com/cloudflare/cf/releases/tag/cf%401.4.0) for v1 build output. Mobile retains cf 1.0.0-beta.27 until its reader accepts v1. The Windows OpenDataLoader conversion used Temurin 27. Android keeps the current Temurin 21 LTS build until its Gradle toolchain supports the newer JDK and a clean build passes for the selected ABI. Mise keys for the two JDKs are recorded in `mise.toml`. XcodeGen 2.49.1 is selected for macOS. The published release was checked from Windows. [XcodeGen release](https://github.com/yonaskolb/XcodeGen/releases/tag/2.49.1)

On December 25, 2026, [Mise 2026.12.17](https://github.com/jdx/mise/releases/tag/v2026.12.17) resolved all 18 Windows selections. Each reported the expected version, including [Codex 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0). The Windows x64 executables for XZ 5.8.5 and Zstandard 1.6.0 matched the published release archives and passed compression and decompression. The conda-forge indexes for x86-64 and arm64 on Linux and macOS list xz-tools 5.8.5 and zstd 1.6.0. These platforms received metadata checks only. [XZ release](https://github.com/tukaani-project/xz/releases/tag/v5.8.5) · [Zstandard release](https://github.com/meta/zstd/releases/tag/v1.6.0) · [xz-tools builds](https://anaconda.org/conda-forge/xz-tools/files) · [zstd builds](https://anaconda.org/conda-forge/zstd/files)

## JavaScript

The three package manifests preserve different versions and dependency roles in isolated workspace members. The [workspace installation procedure](../environments/INSTALL.md) provides the first solve, guarded activation and frozen setup for a clean checkout. Use the physical project Bun. Keep one Aube-generated active lock and preserve the declared lifecycle-script denials.

These inputs select published, unpatched packages for baseline comparisons.
For a patched test, select the canonical bundle for the exact version, bind its
digest and use Aube to generate the corresponding patched dependency edge.
Run the original regression in both environments. Fixture preparation does not
promote patches or modify upstream issues or PRs.

## Browser test tools

After the frozen JavaScript installation, install the browser the regression actually requires. From the repository root in PowerShell, select the physical Bun as described in `../TOOLCHAIN.md`, then run the installed CLI from the chosen member. Keep its browser cache in this checkout and use the same path for the test process.

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) '.cache/playwright-browsers'
$env:PLAYWRIGHT_SKIP_BROWSER_GC = '1'
& $bunExe .cache/dependency-labs/web-native-npm/node_modules/@playwright/test/cli.js install chromium
```

Run the matching browser regression after installation. Native WebView2, WebKit and other OS dependencies are listed in [host prerequisites](../docs/host-prerequisites.md).

## Native crates

The native fixture combines the eight direct Cargo dependencies and preserves
the mobile-only condition on the geolocation plugin. The checked-in Cargo.lock
was generated for this fixture. Tauri 2.13.1 and tauri-build 2.8.1 require Rust 1.92 or newer. Use Cargo 1.101.0 and set `CARGO_TARGET_DIR` to
a directory under the root `.cache` for builds. From `native-rust` run:

```sh
cargo metadata --locked --format-version 1 --filter-platform x86_64-pc-windows-msvc
cargo check --locked
```

On December 25, 2026, the locked Windows x64 graph contained 229 nodes and
`cargo check --locked` passed with [Rust 1.101.0](https://github.com/rust-lang/rust/releases/tag/1.101.0). Native SDKs, linkers and targets
must be available for the platforms being exercised.

Cargo updated 11 transitive dependencies. All 418 registry checksums matched
the crates.io index. No locked release was yanked. Two constraints remain.

- [cargo-platform 0.3.5](https://crates.io/crates/cargo-platform/0.3.5) requires Rust 1.97. Keep 0.3.3 while the fixture supports Rust 1.92. Recheck when a newer release supports that minimum or the fixture raises it.
- [cfg-expr 0.20.11](https://crates.io/crates/cfg-expr/0.20.11/dependencies) requires target-lexicon 0.13.5 exactly. Retry 0.13.6 or newer when cfg-expr allows it.

After either constraint changes, regenerate the lock and repeat both locked checks.

## Python

Use a distinct Windows x86-64 venv for each lock. The document environment
exercises MarkItDown's DOCX, PDF, PPTX and XLSX extras, markdown-it-py and
pypdf. Retrieval uses ChromaDB with explicit vectors for model-free testing.
From the project root, run the interpreter selected by the environment's
`.python-version` with `-m venv .cache/<environment>`. Use its venv Python
to install and verify the frozen wheel set.

```sh
python -I -m pip --isolated install --only-binary=:all: --no-deps -r environments/<environment>/requirements.lock
python -I -m pip --isolated check
```

Replace the placeholder with `document-extraction-pypi` or
`retrieval-benchmark-pypi`. On 2026-12-25 both locks passed a clean wheel
install and `pip check` on Windows x86-64 with CPython 3.14.11. The 38-wheel
document environment converted DOCX, PDF, PPTX and XLSX fixtures to Markdown,
read back a generated PDF with [pypdf 7.4.2](https://pypi.org/project/pypdf/7.4.2/) and rendered Markdown with
[markdown-it-py 4.4.0](https://pypi.org/project/markdown-it-py/4.4.0/). The 84-wheel retrieval environment stored two vectors
in a local Chroma collection and returned the expected nearest neighbor.
The document environment uses lxml 6.2.1. The released parser preserves the
WordprocessingML namespace during DOCX conversion. [DOCX regression](../packages/lxml/HISTORY.md#2026-12-22)

Both environments resolve ONNX Runtime 1.32.0. Retry CPython 3.15 after a
Windows x86-64 ONNX Runtime wheel for its ABI becomes available, then rerun the
frozen installs and these probes. [ONNX Runtime release files](https://pypi.org/project/onnxruntime/1.32.0/#files)

## Optional extractors and speech workers

On December 25, 2026, the Windows tests below used separate environments.
Each optional Python tool has its own direct requirements.in file and interpreter
baseline. These are separate solver inputs. Obtain a package-resolution report and
a compatible lock for the selected OS, architecture and accelerator before installing.
Use that environment's Python with the reviewed lock, then verify the exact package
metadata or executable version. The inventory includes dated installed-package
observations for comparison. Models and native assets have independent version,
license and hash requirements. Select and provision those resources explicitly for
a specific runtime test.

| Distribution | Install and verify |
|---|---|
| Xberg 1.5.5 on Windows | The republished Windows x64 ZIP ([asset 913430972](https://api.github.com/repos/xberg-io/xberg/releases/assets/913430972)) matched SHA-256 `2f5caa7ee73ddfc7123f454587ade2227759a80edbc194ef6adc49980d64d6f3`. Its executable (SHA-256 `1a95256a46f6327b4e73fa3662856bbdd22bd9e4bc8856feaab5cdfc786759e2`) reported 1.5.5 and extracted the expected text from a generated PDF. [Release](https://github.com/xberg-io/xberg/releases/tag/v1.5.5) |
| Marker 2.2.1 | The 68 Windows wheels installed on CPython 3.14.11, including Indra OCR 1.3.1, Surya OCR 0.24.1 and Pillow 13.0.0. `pip check` and the `--help` commands for `marker`, `marker_single` and `surya_ocr` passed. With OCR disabled, Marker’s `PdfProvider` extracted the expected text from a generated PDF. Indra requires ONNX Runtime, which lacks a CPython 3.15 Windows wheel. Retry on publication of a compatible wheel, then verify the CLI, helper lifetime and an offline conversion. [Marker](https://pypi.org/project/marker-pdf/2.2.1/) · [Surya](https://pypi.org/project/surya-ocr/0.24.1/) |
| MinerU 4.5.2 | The 100-distribution graph installed on CPython 3.14.11 using the published Jieba 0.42.1 source archive and wheels for the other packages. `pip check` and `mineru --help` passed. MinerU parsed a generated CSV table and rendered its cell values as Markdown. On Windows x86-64, the installation selected [onnxruntime-windowsml 1.30.1.202610302006](https://pypi.org/project/onnxruntime-windowsml/1.30.1.202610302006/#files) and onnxruntime-ep-webgpu 0.6.0. Importing ONNX Runtime warned `Init provider bridge failed.` The CPU provider ran a generated identity graph and rejected an invalid tensor shape. GPU execution remains unverified. Retry CPython 3.15 when onnxruntime-windowsml supplies a compatible wheel, then rerun the CLI and conversion tests. Retire the Jieba source exception after a Windows wheel-only install, `pip check` and parse pass. [MinerU](https://pypi.org/project/mineru/4.5.2/) · [Jieba](https://pypi.org/project/jieba/0.42.1/#files) |
| Docling Slim 2.159.2 | The standard extra installed from 109 wheels on Windows x86-64 with CPython 3.14.11. `pip check` and `docling --help` passed. The document converter read the paragraph from a generated DOCX. On CPython 3.15.3, Docling Core 2.110.0 requires tree-sitter >=0.25 and <0.27, which lacks a compatible Windows wheel. Retry when that range supplies a wheel or Docling accepts a release that does, then verify the CLI and an offline OCR conversion. [Release](https://pypi.org/project/docling-slim/2.159.2/) |
| OpenDataLoader PDF 2.7.0 | The wheel installed on Windows x86-64 with CPython 3.15.3 and passed `pip check`. A generated PDF converted to Markdown with the expected text using Temurin 27.0.1.1+4. [Release](https://pypi.org/project/opendataloader-pdf/2.7.0/) |
| OmniVoice 0.2.1 | Check out source commit `08be0b4ccbac3e13e374e86fbfead4b4cac343e2` and install it in a dedicated Python 3.10+ environment following its pinned instructions. Select a compatible device-specific PyTorch/Torchaudio build (2.4 or newer) and Transformers (5.3 or newer). Record physical FFmpeg and FFprobe paths. The optional model snapshot is `3fc979d1cd72492cd679c5ac2611e0d7ac047ba1`. Verify code and models independently before a local smoke test. [Pinned source](https://github.com/k2-fsa/OmniVoice/tree/08be0b4ccbac3e13e374e86fbfead4b4cac343e2) · [Model snapshot](https://huggingface.co/k2-fsa/OmniVoice/tree/3fc979d1cd72492cd679c5ac2611e0d7ac047ba1) |

Xberg [republished 1.5.5](https://github.com/xberg-io/xberg/commit/337cda3771aefc71f90f2f8d2e4533b550b1c61a).
The [Windows x64 build](https://github.com/xberg-io/xberg/actions/runs/50679690228/job/156399193647)
passed. The publisher uploaded the replacement ZIP on December 21 at 01:36 UTC.
The [release check](https://github.com/xberg-io/xberg/actions/runs/50679690228/job/156536999529)
found the Windows ZIP but failed because the Intel macOS archive was absent.
The two Windows archives contain the same 20 paths. The executable and four
DLLs changed. The other 15 files, including the license notices, matched byte for byte.
The December 18 ZIP had SHA-256
`007f2eb429d982bd1d5858ca5599c23f544bff922dc3e37996eb77e315be3d6b` and its
executable had SHA-256
`58ead884e1fea5bb044f8b906c68a3628ece7934c9a7509f09c1cefda992e1ec`.
Check the digest when reproducing either build.

The December 22 Windows environments used Docling Slim 2.159.1 and MinerU 4.4.6.
The latter selected onnxruntime-directml 1.24.4 in its 119-distribution installation.
[December 22 inputs and locks](https://github.com/iki/patches/tree/29660f2a06b453a4ac6d0de8f2b21d3571391a47/environments)

The December 18 document environment used pypdf 7.4.1.
[December 18 inputs and locks](https://github.com/iki/patches/tree/3f2ec578c1e4e87115a125c54480ad2aa2f45397/environments)

The December 14 Windows environments used CPython 3.14.11 and 3.15.3, pypdf 7.3.1, markdown-it-py 4.3.0, Docling Slim 2.158.0, Marker 2.2.1, Indra OCR 1.2.0, Surya OCR 0.24.1, MinerU 4.4.6 and OpenDataLoader PDF 2.6.0. [December 14 inputs and locks](https://github.com/iki/patches/tree/c83f5679684757c3adf3a7ee83016a7745960e19/environments)

The December 3 Windows environments used CPython 3.14.10 and 3.15.2, Docling Slim 2.156.0, Marker 2.2.1, Surya OCR 0.24.0, MinerU 4.3.0 and OpenDataLoader PDF 2.5.24. [December 3 inputs and locks](https://github.com/iki/patches/tree/0fbba809bb504ed0aea8e6e7d6247bf97dc9caf2/environments)

The November 28 Windows solves selected Docling Slim 2.154.0 and MinerU 4.2.3 on CPython 3.14.10. The December 3 check also installed their successors and ran the two CLIs. [Earlier environment inputs](https://github.com/iki/patches/tree/e916e0ba4194d62d242c5890c6f94985962768ce/environments)

The previous verified Windows Xberg 1.5.4 ZIP had SHA-256 `916d7178eaad177da6da8895331763beababff986b86eaf66ff1312aba5c5131` and its executable had SHA-256 `a74db7e32c9872f3679986254a2de56490738ceff07fa16c3482538b77e0ea8b`. [1.5.4 release](https://github.com/xberg-io/xberg/releases/tag/v1.5.4)

Windows Xberg 1.4.0 previously supplied a verified CLI when releases 1.4.1
and 1.4.2 omitted it. Its ZIP SHA-256 was
`83fa70ac76a11d666b585481776697576529bc1545857a910223aead927436f1` and
its executable SHA-256 was `a043c529a0c5a3f27b402748e0c491636e8dee20d4d2c12e7dd93c26add97cb2`. [1.4.0 release](https://github.com/xberg-io/xberg/releases/tag/v1.4.0)

The previous Windows Xberg 1.3.3 executable had SHA-256 `8206bb3117633639c23bc949cf45340233b469db3bafd0420807cd15503c0d0d`. [Earlier release](https://github.com/xberg-io/xberg/releases/tag/v1.3.3)

Marker 2.2.0 previously selected Surya 0.23.0 and Pillow 10.4.0, limiting its
Windows wheel set to CPython 3.13.18. Marker 2.2.1 removed the Surya version
constraint, and the 3.14.10 install passed the CLI checks above.
[Earlier Marker release](https://pypi.org/project/marker-pdf/2.2.0/)

The historical Windows Marker 2.0.0 and Surya 0.22.1 baseline selected Vulkan
llama.cpp helper b11146, archive SHA-256
`55a378aa095b466979d85075234f66d7655c7a7483222af0c006c0e55b4d7bd6`.
[Historical helper](https://github.com/ggml-org/llama.cpp/releases/tag/b11146)

The previous Windows Vulkan helper b12830 had ZIP SHA-256
`933d0c91c7882bb5e3c407b486c1ec974ae893d4e6b67fd4e51d441ccd97d526` and
executable SHA-256 `2d019b636885727b9142c52b5e901e7b724f194ba0f539e589cd2a8cba65a62c`.
[Earlier release](https://github.com/ggml-org/llama.cpp/releases/tag/b12830)

The Windows Vulkan helper b12969 had ZIP SHA-256
`3fee05b4c7123a20a4a4c314b117ad87c31191565ed5baf84af90ee0766a344f` and
executable SHA-256 `e2043b647441edcae998ba937673116c11646ff313532cd095660bb5f8d0dc7b`.
[Earlier release](https://github.com/ggml-org/llama.cpp/releases/tag/b12969)

The Windows Vulkan helper b13171 had ZIP SHA-256
`71436f810fce3195ce5f90603184cc14da31f5401c60d1624ef8c723ff74a0cd` and
executable SHA-256 `8f3d4c007ce18d85ceb1258030510c4270a4a6d4cc6273a29ac348d4a580f9a9`.
[Earlier release](https://github.com/ggml-org/llama.cpp/releases/tag/b13171)

The Windows Vulkan helper b13435 had ZIP SHA-256
`3944d9c22ea564b768eff65086dd701686912b9d4c4f88306dff6fe9c35fffc4` and
executable SHA-256 `5112dd775d8689f0fb4383c5353db9ac1e652ef98639b82b508fc306df721c4e`.
[Earlier release](https://github.com/ggml-org/llama.cpp/releases/tag/b13435)

The Windows Vulkan helper b13598 had ZIP SHA-256
`affdf5a87f6bf6cc6ace883b0c848b80b85fc5303aa399fe3834906fee840fa6` and
executable SHA-256 `6da0582d2ddf3761b6242b27ed802cbc6facf536b5dbea565150e78ebed394c7`.
[Earlier release](https://github.com/ggml-org/llama.cpp/releases/tag/b13598)

The [llama.cpp v1.2.0 release](https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0)
did not include a Windows x64 Vulkan archive. The latest published Windows x64
Vulkan build on December 25 was the prerelease b13710. Its ZIP matched
SHA-256 `0fc304dd213c509effb10065311497023d1e708f69e0a7aee3a666812d4fd0e4`.
The `llama-server.exe` SHA-256 was
`0fbfe1fb2105d3f107f1161128eeb7b600b9d0490279aed491da62d3773dd475`.
It reported build 13710, served a healthy loopback response using an empty model
directory, and terminated. Model-backed conversion and helper lifetime under
Surya remain unverified. MinerU and Docling also await their model and accelerator
checks. [Windows helper release](https://github.com/ggml-org/llama.cpp/releases/tag/b13710)
