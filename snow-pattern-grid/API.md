# Snow Pattern Grid: native DOM API

[Source](index.html) · [Runtime](snow-pattern-grid.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore binary array |
| `#clear` | button; no declared attributes | click: empty tiles/history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#grid` (div)
- `#result` (p)
- `#status` (p) role=status

Private 4×4 binary tile array, target row totals2,1,2,1 and columns2,1,1,2. Click records previous array then toggles. Draw computes row/column sums and exact all-match verdict (not unique hidden picture); summary filled count. Undo restores snapshot, Clear empties and deletes history. Fictional local number puzzle only.

Completion remains editable; only sums checked, not uniqueness or specific solution. Every toggle pushes snapshot, clear drops history. Native disabled Undo guards empty, raw callback assumes enabled. No actual terrain, weather, science, export or navigation.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
