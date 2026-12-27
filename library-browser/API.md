# Library Browser: native DOM API

[Source](index.html) · [Runtime](library-browser.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#query` | input; type=search | input: literal title filter |
| `#shelf` | select; no declared attributes | change: category filter |
| `#order` | select; no declared attributes | change: sort displayed list |
| `#clear` | button; no declared attributes | click: restore default fields/detail |

- `#shelf`: All (`All`), Stories (`Stories`), Study (`Study`)
- `#order`: Title (`title`), Pages (`pages`)

Declared output nodes:

- `#summary` (span)
- `#books` (div)
- `#detail` (p)
- `#status` (p) role=status

Five fixed fictional title records with category/page count. Search literal lowercased substring of title only, shelf exact filter or All, copy sorted by title localeCompare or ascending page count. Clicking a visible title writes detail; subsequent search/filter/sort redraw buttons without clearing prior detail. Clear resets fields and detail prompt. No external library lookup, real book data or account.

Search no trim, no category/page matching. Selected detail can refer to title no longer visible; Clear explicitly resets it. No sorting of underlying dataset, editing, tracking or export. Fictional titles/page counts only.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
