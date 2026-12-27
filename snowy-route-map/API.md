# Snowy Route Map: native DOM API

[Source](index.html) · [Runtime](snowy-route-map.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#from` | select; no declared attributes | change: select fictional start label |
| `#to` | select; no declared attributes | change: select fictional end label |
| `#closed` | input; type=checkbox | change: toggle one toy connection |

- `#from`: Gate (`Gate`), Hall (`Hall`), Library (`Library`), Club (`Club`), Classroom (`Classroom`)
- `#to`: Classroom (`Classroom`), Gate (`Gate`), Hall (`Hall`), Library (`Library`), Club (`Club`)

Declared output nodes:

- `#summary` (span)
- `#map` (svg)
- `#edges` (g)
- `#nodes` (g)
- `#route` (p)
- `#status` (p) role=status

Fixed five invented school-label nodes with six undirected decorative graph connections. Native from/to select and closure flag update a fixed local toy graph; shows the chosen connected label sequence and hop count. Closing Gate–Hall removes only that abstract connection while drawing it dashed. Equal endpoints produce one label and zero hops. No real geography, navigation, targeting, trip planning or safe travel guidance.

This graph holds only five fictional labels with no real-world coordinates, distance, obstacle data or travel implications. Closure is a local edge flag, not actual availability. Same endpoint returns zero steps. Existing toy output only, no guidance, targeting, export or external data.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
