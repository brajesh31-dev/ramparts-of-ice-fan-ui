# Temperature Card: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native range, unit select, Switch button remain focusable. The written two-value result carries model independently of SVG fill. Native select change updates range bounds; Switch does different operation. No audible alert, real sensor or safety claim.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native range boundaries differ by selected unit; Switch uses exact calculation and sets step any before value. Direct select can clamp an old number as bounds change; read actual field not prior value. Text one-decimal rounded; fill visual clamps model proportion. No health guidance, weather forecast, temperature calibration or download.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
