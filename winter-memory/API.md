# Winter Memory: native DOM API

[Source](index.html) · [Runtime](winter-memory.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear two unmatched temporary open indices |
| `#reset` | button; no declared attributes | click: fixed deck clear open/matched/attempts |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p) role=status

Fixed eight token labels with four matching pairs. Click hidden enabled card reveals, checks pair when second open; attempts increments per pair. Matching adds indices to Set and clears temporary open list. Mismatch holds two open and disables all cards until Hide mismatch; Hide disabled unless open exactly2. Reset same deck and clears attempts. No randomization, personal memory evaluation or actual record.

Raw callback guards open length and existing matched index in addition to native disabled. Mismatch cannot self-clear automatically. Single reveal cannot hide via disabled Hide; select second or Restart. Attempt count not individual clicks. No actual cognitive assessment, scores or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
