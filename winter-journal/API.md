# Winter Journal: native DOM API

[Source](index.html) · [Runtime](winter-journal.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#date` | input; type=date; value=2026-12-23 | read fictional date on Save |
| `#title` | input; value=Snow at the window; maxlength=40 | read trimmed neutral title |
| `#body` | textarea; rows=3; maxlength=220 | read trimmed neutral note |
| `#save` | button; no declared attributes | click: add or edit local ID |
| `#undo` | button; no declared attributes | click: restore latest removed entry |
| `#export` | button; no declared attributes | click: existing local JSON request |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#notes` (div)
- `#status` (p) role=status

Local entries start empty; stable increasing ID, native date, trimmed title/body, sorted display/export by date then ID. Edit sets editing ID and loads existing fields into controls, changes Add label to Save edit. Valid Save edit mutates existing object, clears editing flag, otherwise appends new ID. Remove pushes object history, clears editing if same ID. Undo re-adds latest removed record only, not edits/additions. No actual diary, personal records or sharing.

Blank date/title/body rejected. Save does not clear fields. Remove other entry while editing retains editing; remove same clears flag/label, not fields. Undo restores removed entry without changing current edit selection. Duplicate text/date allowed, stable ID increments and never reused, export all sorted entries existing local JSON only. No export executed.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
