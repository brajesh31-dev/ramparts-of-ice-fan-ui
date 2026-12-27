# Club Poster: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled title/date/color/alignment use input events, source SVG text elements persist while attributes change. Summary not readiness indicator; review literal text and chosen anchor. Native date picker varies. Existing download is local request, not Send.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Date output native ISO text, no date/time conversion or real schedule. Blank title/date copied as empty; no validation. Native max length limits text editing, not layout fit. Color affects background only. Existing SVG download would serialize original host geometry/text, not raster art, no actual export here.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
