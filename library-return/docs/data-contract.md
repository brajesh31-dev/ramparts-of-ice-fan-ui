# Library Return: actual DOM state and data contract

[Implementation](../library-return.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#date` | input; type=date; value=2026-12-23 | input: fictional date field |
| `#days` | select; no declared attributes | input: model duration choice |
| `#renew` | input; type=checkbox | input: fixed extra toy days checkbox |
| `#save` | button; no declared attributes | click: existing valid JSON request only |

- `#days`: 7 days (`7`), 14 days (`14`), 21 days (`21`)

## Declared outputs

- `#summary` (span)
- `#from` (p)
- `#due` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native date, chosen model duration7/14/21 and renewal checkbox. When nonempty constructs local fictional UTC date arithmetic and adds integer days plus7 renewal if checked, outputs ISO due. Missing date sets error and returns null without updating old result; later valid render does not clear error. Existing local JSON save only if valid, no actual loan, calendar, official return date or notification.

## Edge behavior

UTC midnight and setUTCDate arithmetic, not local timezone/DST. Renewal exactly plus7, not repeated real transactions. Save redraw validates date then requests existing local JSON; no export performed. This is fictional arithmetic only, not actual time-sensitive appointment or deadlines.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
