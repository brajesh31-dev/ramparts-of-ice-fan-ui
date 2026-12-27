# Winter Memory: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native card names Card N plus revealed token. Matched/open disabled, mismatch disables grid, separate Hide button recovers only if two unmatched. Rebuild replaces controls without explicit focus restore; verify next keyboard path. Persistent Restart. Summary ALL MATCHED only at full match, result detailed count.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Raw callback guards open length and existing matched index in addition to native disabled. Mismatch cannot self-clear automatically. Single reveal cannot hide via disabled Hide; select second or Restart. Attempt count not individual clicks. No actual cognitive assessment, scores or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
