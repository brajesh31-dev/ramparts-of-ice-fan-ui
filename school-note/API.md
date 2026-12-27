# School Note: native DOM API

[Source](index.html) · [Runtime](school-note.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#title` | input; value=School club reminder; maxlength=35 | input: mirror heading |
| `#message` | textarea; rows=3; maxlength=160 | input: mirror body/count |
| `#size` | input; type=range; min=14; max=28; value=18 | input: CSS font size |
| `#align` | select; no declared attributes | input: text alignment |
| `#save` | button; no declared attributes | click: existing plaintext request |

- `#align`: left (`left`), center (`center`), right (`right`)

Declared output nodes:

- `#summary` (span)
- `#note` (article)
- `#heading` (h2)
- `#body` (p)
- `#status` (p) role=status

Native title/body raw text mirrored. Body fontSize CSS px and note textAlign; summary body.length UTF-16 code units not words or graphemes. Existing Save calls draw and requests plain text title newline body, without styling or raster. Local preview only, not actual notice, reminder sending, school contact or calendar.

Native maxlength limits ordinary editing, but count uses UTF-16 units. Title excluded; blank body still preview. Size displayed CSS px not actual printing dimension or guarantee legibility. Export request local plain-text only; not executed. No sensitive student names.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
