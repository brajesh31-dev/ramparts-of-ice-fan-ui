# Library Return: native DOM API

[Source](index.html) · [Runtime](library-return.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#date` | input; type=date; value=2026-12-23 | input: fictional date field |
| `#days` | select; no declared attributes | input: model duration choice |
| `#renew` | input; type=checkbox | input: fixed extra toy days checkbox |
| `#save` | button; no declared attributes | click: existing valid JSON request only |

- `#days`: 7 days (`7`), 14 days (`14`), 21 days (`21`)

Declared output nodes:

- `#summary` (span)
- `#from` (p)
- `#due` (p)
- `#status` (p) role=status

Native date, chosen model duration7/14/21 and renewal checkbox. When nonempty constructs local fictional UTC date arithmetic and adds integer days plus7 renewal if checked, outputs ISO due. Missing date sets error and returns null without updating old result; later valid render does not clear error. Existing local JSON save only if valid, no actual loan, calendar, official return date or notification.

UTC midnight and setUTCDate arithmetic, not local timezone/DST. Renewal exactly plus7, not repeated real transactions. Save redraw validates date then requests existing local JSON; no export performed. This is fictional arithmetic only, not actual time-sensitive appointment or deadlines.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
