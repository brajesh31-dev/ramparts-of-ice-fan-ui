# Club Poster: actual DOM state and data contract

[Implementation](../club-poster.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#name` | input; value=Art afternoon; maxlength=20 | input: mirror title |
| `#day` | input; type=date; value=2026-12-23 | input: mirror fictional date |
| `#color` | select; no declared attributes | input: background fill |
| `#align` | select; no declared attributes | input: set SVG text anchor and x |
| `#save` | button; no declared attributes | click: existing local SVG request |

- `#color`: Mist blue (`#6b89b8`), Lavender (`#936f9d`), Peach (`#a56864`)
- `#align`: Center (`middle`), Left (`start`), Right (`end`)

## Declared outputs

- `#summary` (span)
- `#poster` (svg)
- `#bg` (rect)
- `#title` (text)
- `#date` (text)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four native fields write title and native date to literal SVG text, fill color to background and text anchor/position shared by title/date. Center x150, Left start x24, Right end x276. Summary constant CLUB POSTER even blank title/date. Existing explicit Save serializes current original host SVG, no actual print, publication, invitation, booking or event.

## Edge behavior

Date output native ISO text, no date/time conversion or real schedule. Blank title/date copied as empty; no validation. Native max length limits text editing, not layout fit. Color affects background only. Existing SVG download would serialize original host geometry/text, not raster art, no actual export here.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
