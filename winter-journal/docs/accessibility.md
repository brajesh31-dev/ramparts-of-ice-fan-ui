# Winter Journal: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Persistent native fields and Save/Add, generated Edit/Remove buttons have numeric stable IDs. Edit writes fields but no focus call; row draw replaces buttons with no restoration. Undo native disabled empty. Status may remain after valid Save subsequent to validation failure; actual count/title authoritative.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank date/title/body rejected. Save does not clear fields. Remove other entry while editing retains editing; remove same clears flag/label, not fields. Undo restores removed entry without changing current edit selection. Duplicate text/date allowed, stable ID increments and never reused, export all sorted entries existing local JSON only. No export executed.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
