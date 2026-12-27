# Snow Pattern Grid: actual DOM state and data contract

[Implementation](../snow-pattern-grid.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore binary array |
| `#clear` | button; no declared attributes | click: empty tiles/history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#grid` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private 4×4 binary tile array, target row totals2,1,2,1 and columns2,1,1,2. Click records previous array then toggles. Draw computes row/column sums and exact all-match verdict (not unique hidden picture); summary filled count. Undo restores snapshot, Clear empties and deletes history. Fictional local number puzzle only.

## Edge behavior

Completion remains editable; only sums checked, not uniqueness or specific solution. Every toggle pushes snapshot, clear drops history. Native disabled Undo guards empty, raw callback assumes enabled. No actual terrain, weather, science, export or navigation.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
