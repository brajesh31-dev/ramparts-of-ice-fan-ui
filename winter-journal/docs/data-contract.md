# Winter Journal: actual DOM state and data contract

[Implementation](../winter-journal.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#date` | input; type=date; value=2026-12-23 | read fictional date on Save |
| `#title` | input; value=Snow at the window; maxlength=40 | read trimmed neutral title |
| `#body` | textarea; rows=3; maxlength=220 | read trimmed neutral note |
| `#save` | button; no declared attributes | click: add or edit local ID |
| `#undo` | button; no declared attributes | click: restore latest removed entry |
| `#export` | button; no declared attributes | click: existing local JSON request |

No native select options.

## Declared outputs

- `#summary` (span)
- `#notes` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Local entries start empty; stable increasing ID, native date, trimmed title/body, sorted display/export by date then ID. Edit sets editing ID and loads existing fields into controls, changes Add label to Save edit. Valid Save edit mutates existing object, clears editing flag, otherwise appends new ID. Remove pushes object history, clears editing if same ID. Undo re-adds latest removed record only, not edits/additions. No actual diary, personal records or sharing.

## Edge behavior

Blank date/title/body rejected. Save does not clear fields. Remove other entry while editing retains editing; remove same clears flag/label, not fields. Undo restores removed entry without changing current edit selection. Duplicate text/date allowed, stable ID increments and never reused, export all sorted entries existing local JSON only. No export executed.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
