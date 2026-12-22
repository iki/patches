# lxml history

## 2026-11-28

Verified the `lxml-docx-namespace` hold on Windows x86-64 using CPython
3.14.10, MarkItDown 0.1.9, Beautiful Soup 4.15.0 and Mammoth 1.13.0. The
input was a generated DOCX with a namespaced body and one paragraph.
Each row below used the same input and command, with the parser wheel
selected before importing the document stack.

| Remaining document dependencies | lxml 6.1.3 | lxml 6.2.0 |
|---|---|---|
| 2026-11-20 lock | Paragraph text extracted | DOCX conversion failed |
| 2026-11-28 solve | Paragraph text extracted | DOCX conversion failed |

To repeat either comparison, install its document lock in two fresh venvs.
Replace only the lxml pin with 6.2.0 in the second copy. Run the parser probe
from the package README and use MarkItDown to convert the same one-paragraph
DOCX in both environments. [2026-11-20 lock](https://github.com/iki/patches/blob/5246238c70ae3d2fad828e1440b155992061b091/environments/document-extraction-pypi/requirements.lock) · [2026-11-28 lock](https://github.com/iki/patches/blob/e916e0ba4194d62d242c5890c6f94985962768ce/environments/document-extraction-pypi/requirements.lock)

With 6.1.3, the intermediate XML retained the namespace declaration and
`w:body`. With 6.2.0, the output contained unqualified `document` and
`body` and Mammoth raised `ValueError`. A second probe using lxml alone
showed that `start_ns()` received the prefix and URI in both versions.
Only 6.1.3 supplied that binding in the map passed to `start()` on a target
without `end_ns()`. Adding an empty `end_ns()` method restored the namespace
map on 6.2.0. This matches the existing upstream report.
[Upstream bug 2178248](https://bugs.launchpad.net/lxml/+bug/2178248)

The fresh 38-wheel document environment passed `pip check` with 6.1.3,
converted DOCX, PDF, PPTX and XLSX to their expected text, and passed the PDF
round trip and Markdown rendering probes.

| Published CPython 3.14 Windows x86-64 wheel | SHA-256 |
|---|---|
| lxml 6.1.3 | `66299564c046bc7e0cc5de5106601eae907e9fa5904cd68a323380a8502f7861` |
| lxml 6.2.0 | `9f26ec085582ed756abd3acd4c305a2c34b2542d0cddc40ec692d2caf462fda6` |

The 6.2.0 release includes security fixes. The 6.1.3 fixture records the
compatibility failure and its passing control. [6.1.3 release files](https://pypi.org/project/lxml/6.1.3/#files) · [6.2.0 release files](https://pypi.org/project/lxml/6.2.0/#files) · [Release notes](https://github.com/lxml/lxml/blob/lxml-6.2.0/CHANGES.txt)

## 2026-12-03

Retired `lxml-docx-namespace` and the Windows document fixture’s 6.1.3 hold
after published 6.2.1 passed the parser and DOCX regressions. Stefan Behnel
corrected the callback condition for parser targets without `end_ns()`.
[Source fix](https://github.com/lxml/lxml/commit/588e38914a5ac2e348097c6f9dc57e20e9e6d135) · [6.2.1 release notes](https://lxml.de/6.2/changes-6.2.1.html) · [Upstream report](https://bugs.launchpad.net/lxml/+bug/2178248)

On Windows x86-64 with CPython 3.14.10, MarkItDown 0.1.10, Beautiful Soup
4.15.0 and Mammoth 1.13.0, the 6.2.1 wheel delivered the prefix and URI
to `start()`. After Beautiful Soup serialized the generated one-paragraph
DOCX’s XML, the body still had its WordprocessingML namespace. MarkItDown
extracted the expected text. Substituting only lxml 6.2.0 in a separate
process yielded an empty map, an unqualified body and Mammoth’s missing-body
error. Repeating both cases with the previous MarkItDown 0.1.9 gave the same
results. The CPython 3.14 Windows x86-64 6.2.1 wheel SHA-256 was
`4507e3c6e0586c7d26aae76afe0c397a438f428ec8b9924ed60b2a482b6c24c7`.
[6.2.1 release files](https://pypi.org/project/lxml/6.2.1/#files)

The frozen 38-wheel environment passed `pip check` and converted DOCX, PDF,
PPTX and XLSX fixtures. The generated PDF round trip and Markdown rendering
also passed. [Parser probe](README.md#lxml-docx-namespace) · [December 3 lock](https://github.com/iki/patches/blob/0fbba809bb504ed0aea8e6e7d6247bf97dc9caf2/environments/document-extraction-pypi/requirements.lock)

## 2026-12-14

Repeated the namespace and DOCX checks after upgrading CPython to 3.14.11
and Mammoth to 1.13.1 on Windows x86-64. With MarkItDown 0.1.10 and
Beautiful Soup 4.15.0, the same lxml 6.2.1 wheel preserved the namespace
map and the WordprocessingML body. MarkItDown extracted the paragraph.
Substituting only lxml 6.2.0 again produced an empty map, an unqualified
body and Mammoth’s missing-body error. The fresh 38-wheel install passed
`pip check` and converted all four document formats.
[December 14 lock](https://github.com/iki/patches/blob/c83f5679684757c3adf3a7ee83016a7745960e19/environments/document-extraction-pypi/requirements.lock) · [Mammoth release](https://pypi.org/project/mammoth/1.13.1/)

## 2026-12-18

Retested the [parser probe](README.md#lxml-docx-namespace) on Windows x86-64
with CPython 3.14.11. The target received the declared namespace in all four
cases on lxml 6.2.1. On 6.2.0 it received an empty map with neither namespace
callback or with only `start_ns()`. It received the correct map with only
`end_ns()` or with both callbacks. Both wheels preserved the expanded names
of the element and its qualified attribute in all four cases.

The refreshed 38-wheel environment passed `pip check` and converted DOCX,
PDF, PPTX and XLSX. The DOCX body retained its namespace with 6.2.1. With
only lxml changed to 6.2.0, Beautiful Soup 4.15.0 serialized an unqualified
body and Mammoth 1.13.1 reported the missing body through MarkItDown 0.1.10.
[December 18 lock](https://github.com/iki/patches/blob/3f2ec578c1e4e87115a125c54480ad2aa2f45397/environments/document-extraction-pypi/requirements.lock) · [Upstream report](https://bugs.launchpad.net/lxml/+bug/2178248)

## 2026-12-22

The Windows x86-64 [document lock](../../environments/document-extraction-pypi/requirements.lock)
now selects [Soup Sieve 4.1.6](https://pypi.org/project/soupsieve/4.1.6/) and
[pypdf 7.4.2](https://pypi.org/project/pypdf/7.4.2/). On CPython 3.14.11
the 38-wheel install passed `pip check` and converted DOCX, PDF, PPTX and XLSX.
With lxml 6.2.1, Beautiful Soup 4.15.0 preserved the WordprocessingML body
and MarkItDown 0.1.10 extracted the paragraph. Substituting 6.2.0 reproduced
the missing namespace and Mammoth 1.13.1’s missing-body error.

The [parser probe](README.md#lxml-docx-namespace) passed on 6.2.1 with every
combination of `start_ns()` and `end_ns()`. The 6.2.0 control lost the
namespace map in both cases without `end_ns()`. The 6.1.3 hold stays retired.
