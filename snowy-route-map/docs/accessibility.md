# Snowy Route Map: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native selects and closure checkbox change events; textual sequence and count independent of decorative SVG. SVG lines/nodes rebuilt while controls remain. No accessible geolocation, pointer navigation or external map service. Source summary constant MODEL SCHOOL MAP.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: This graph holds only five fictional labels with no real-world coordinates, distance, obstacle data or travel implications. Closure is a local edge flag, not actual availability. Same endpoint returns zero steps. Existing toy output only, no guidance, targeting, export or external data.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
