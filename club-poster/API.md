# Club Poster: native DOM API

[Source](index.html) · [Runtime](club-poster.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#name` | input; value=Art afternoon; maxlength=20 | input: mirror title |
| `#day` | input; type=date; value=2026-12-23 | input: mirror fictional date |
| `#color` | select; no declared attributes | input: background fill |
| `#align` | select; no declared attributes | input: set SVG text anchor and x |
| `#save` | button; no declared attributes | click: existing local SVG request |

- `#color`: Mist blue (`#6b89b8`), Lavender (`#936f9d`), Peach (`#a56864`)
- `#align`: Center (`middle`), Left (`start`), Right (`end`)

Declared output nodes:

- `#summary` (span)
- `#poster` (svg)
- `#bg` (rect)
- `#title` (text)
- `#date` (text)
- `#status` (p) role=status

Four native fields write title and native date to literal SVG text, fill color to background and text anchor/position shared by title/date. Center x150, Left start x24, Right end x276. Summary constant CLUB POSTER even blank title/date. Existing explicit Save serializes current original host SVG, no actual print, publication, invitation, booking or event.

Date output native ISO text, no date/time conversion or real schedule. Blank title/date copied as empty; no validation. Native max length limits text editing, not layout fit. Color affects background only. Existing SVG download would serialize original host geometry/text, not raster art, no actual export here.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
