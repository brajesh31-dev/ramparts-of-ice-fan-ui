# School Note: actual DOM state and data contract

[Implementation](../school-note.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#title` | input; value=School club reminder; maxlength=35 | input: mirror heading |
| `#message` | textarea; rows=3; maxlength=160 | input: mirror body/count |
| `#size` | input; type=range; min=14; max=28; value=18 | input: CSS font size |
| `#align` | select; no declared attributes | input: text alignment |
| `#save` | button; no declared attributes | click: existing plaintext request |

- `#align`: left (`left`), center (`center`), right (`right`)

## Declared outputs

- `#summary` (span)
- `#note` (article)
- `#heading` (h2)
- `#body` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native title/body raw text mirrored. Body fontSize CSS px and note textAlign; summary body.length UTF-16 code units not words or graphemes. Existing Save calls draw and requests plain text title newline body, without styling or raster. Local preview only, not actual notice, reminder sending, school contact or calendar.

## Edge behavior

Native maxlength limits ordinary editing, but count uses UTF-16 units. Title excluded; blank body still preview. Size displayed CSS px not actual printing dimension or guarantee legibility. Export request local plain-text only; not executed. No sensitive student names.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
