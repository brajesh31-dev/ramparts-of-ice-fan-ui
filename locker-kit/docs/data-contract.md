# Locker Kit: actual DOM state and data contract

[Implementation](../locker-kit.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#item` | select; no declared attributes | read current native item/empty value on slot click |
| `#undo` | button; no declared attributes | click: previous slot array |
| `#reset` | button; no declared attributes | click: snapshot then clear all |

- `#item`: Notebook (`Notebook`), Pencil case (`Pencil case`), Art folder (`Art folder`), Library book (`Library book`), Lunch bag (`Lunch bag`), Remove (``)

## Declared outputs

- `#summary` (span)
- `#locker` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six private slots initially two sample items. Click slot sets selected native item or empty Remove. Reject if nonempty selection exists in another slot; already equal value no-op. Accepted edits snapshot full array. Clear records snapshot then empties all, can Undo restore. Summary count nonempty. No actual lockers, belongings, security/access or inventory.

## Edge behavior

Selection alone not edit. Remove option native empty string clears targeted slot, including occupied; identical assignment performs no history. Clear records snapshot even empty. Undo restores slots not selector. No real inventory, locker opening, access control or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
