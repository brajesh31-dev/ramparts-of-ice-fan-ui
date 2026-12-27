# School Note: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled title/text area/range/select use input; preview white-space pre-wrap. Count independent of width, size and alignment; fields persist. Extra whitespace literal in preview. No automatic announcements, message delivery or remote service.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native maxlength limits ordinary editing, but count uses UTF-16 units. Title excluded; blank body still preview. Size displayed CSS px not actual printing dimension or guarantee legibility. Export request local plain-text only; not executed. No sensitive student names.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
