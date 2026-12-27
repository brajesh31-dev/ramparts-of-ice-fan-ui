# Locker Kit: native DOM API

[Source](index.html) · [Runtime](locker-kit.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#item` | select; no declared attributes | read current native item/empty value on slot click |
| `#undo` | button; no declared attributes | click: previous slot array |
| `#reset` | button; no declared attributes | click: snapshot then clear all |

- `#item`: Notebook (`Notebook`), Pencil case (`Pencil case`), Art folder (`Art folder`), Library book (`Library book`), Lunch bag (`Lunch bag`), Remove (``)

Declared output nodes:

- `#summary` (span)
- `#locker` (div)
- `#status` (p) role=status

Six private slots initially two sample items. Click slot sets selected native item or empty Remove. Reject if nonempty selection exists in another slot; already equal value no-op. Accepted edits snapshot full array. Clear records snapshot then empties all, can Undo restore. Summary count nonempty. No actual lockers, belongings, security/access or inventory.

Selection alone not edit. Remove option native empty string clears targeted slot, including occupied; identical assignment performs no history. Clear records snapshot even empty. Undo restores slots not selector. No real inventory, locker opening, access control or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
