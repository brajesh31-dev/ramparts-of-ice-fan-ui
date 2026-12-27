# Locker Kit: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated slot button named Slot N and item/empty, data-used boolean. Redraw replaces buttons without focus restore; native select/Undo/Clear persist. Failed duplicate state leaves old status after success or undo because draw does not clear; inspect count.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Selection alone not edit. Remove option native empty string clears targeted slot, including occupied; identical assignment performs no history. Clear records snapshot even empty. Undo restores slots not selector. No real inventory, locker opening, access control or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
