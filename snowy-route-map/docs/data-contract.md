# Snowy Route Map: actual DOM state and data contract

[Implementation](../snowy-route-map.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#from` | select; no declared attributes | change: select fictional start label |
| `#to` | select; no declared attributes | change: select fictional end label |
| `#closed` | input; type=checkbox | change: toggle one toy connection |

- `#from`: Gate (`Gate`), Hall (`Hall`), Library (`Library`), Club (`Club`), Classroom (`Classroom`)
- `#to`: Classroom (`Classroom`), Gate (`Gate`), Hall (`Hall`), Library (`Library`), Club (`Club`)

## Declared outputs

- `#summary` (span)
- `#map` (svg)
- `#edges` (g)
- `#nodes` (g)
- `#route` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed five invented school-label nodes with six undirected decorative graph connections. Native from/to select and closure flag update a fixed local toy graph; shows the chosen connected label sequence and hop count. Closing Gate–Hall removes only that abstract connection while drawing it dashed. Equal endpoints produce one label and zero hops. No real geography, navigation, targeting, trip planning or safe travel guidance.

## Edge behavior

This graph holds only five fictional labels with no real-world coordinates, distance, obstacle data or travel implications. Closure is a local edge flag, not actual availability. Same endpoint returns zero steps. Existing toy output only, no guidance, targeting, export or external data.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
