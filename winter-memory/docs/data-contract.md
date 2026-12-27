# Winter Memory: actual DOM state and data contract

[Implementation](../winter-memory.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear two unmatched temporary open indices |
| `#reset` | button; no declared attributes | click: fixed deck clear open/matched/attempts |

No native select options.

## Declared outputs

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed eight token labels with four matching pairs. Click hidden enabled card reveals, checks pair when second open; attempts increments per pair. Matching adds indices to Set and clears temporary open list. Mismatch holds two open and disables all cards until Hide mismatch; Hide disabled unless open exactly2. Reset same deck and clears attempts. No randomization, personal memory evaluation or actual record.

## Edge behavior

Raw callback guards open length and existing matched index in addition to native disabled. Mismatch cannot self-clear automatically. Single reveal cannot hide via disabled Hide; select second or Restart. Attempt count not individual clicks. No actual cognitive assessment, scores or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
