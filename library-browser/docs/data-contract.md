# Library Browser: actual DOM state and data contract

[Implementation](../library-browser.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#query` | input; type=search | input: literal title filter |
| `#shelf` | select; no declared attributes | change: category filter |
| `#order` | select; no declared attributes | change: sort displayed list |
| `#clear` | button; no declared attributes | click: restore default fields/detail |

- `#shelf`: All (`All`), Stories (`Stories`), Study (`Study`)
- `#order`: Title (`title`), Pages (`pages`)

## Declared outputs

- `#summary` (span)
- `#books` (div)
- `#detail` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Five fixed fictional title records with category/page count. Search literal lowercased substring of title only, shelf exact filter or All, copy sorted by title localeCompare or ascending page count. Clicking a visible title writes detail; subsequent search/filter/sort redraw buttons without clearing prior detail. Clear resets fields and detail prompt. No external library lookup, real book data or account.

## Edge behavior

Search no trim, no category/page matching. Selected detail can refer to title no longer visible; Clear explicitly resets it. No sorting of underlying dataset, editing, tracking or export. Fictional titles/page counts only.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
