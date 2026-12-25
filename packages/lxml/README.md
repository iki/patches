# lxml

## lxml-docx-namespace

The Windows document-extraction environment uses the unmodified lxml 6.2.1
wheel. On December 25, 2026, its parser passed the declared namespace to a
target that implements `start()` without `end_ns()`. Beautiful Soup preserved
the namespaced WordprocessingML body and MarkItDown extracted the DOCX
paragraph. The catalog retired the 6.1.3 compatibility hold on December 3. [Verified release](https://pypi.org/project/lxml/6.2.1/) · [Package history](HISTORY.md#2026-12-22) · [Document lock](../../environments/document-extraction-pypi/requirements.lock)

This parser probe exercises the original failure. The target receives both
the expanded tag and its declared prefix.

```python
from lxml import etree


class Target:
    def start(self, tag, attributes, nsmap):
        assert tag == "{urn:catalog:doc}document"
        assert dict(nsmap) == {"w": "urn:catalog:doc"}

    def close(self):
        pass


etree.fromstring(
    b'<w:document xmlns:w="urn:catalog:doc"/>',
    etree.XMLParser(target=Target()),
)
```

The same probe fails on 6.2.0, which passes an empty namespace map. See the
package history for the corresponding DOCX regression, exact versions and
wheel identities. [Upstream bug 2178248](https://bugs.launchpad.net/lxml/+bug/2178248)
