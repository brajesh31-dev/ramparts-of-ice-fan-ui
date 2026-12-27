# Club Roster: native DOM API

[Source](index.html) · [Runtime](club-roster.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#name` | input; maxlength=30 | read trimmed fictional alias on Add |
| `#role` | select; no declared attributes | read selected decorative role |
| `#add` | button; no declared attributes | click: append if unique |
| `#undo` | button; no declared attributes | click: restore removal if nonduplicate |
| `#save` | button; no declared attributes | click: existing local JSON request |

- `#role`: Reader (`Reader`), Artist (`Artist`), Organizer (`Organizer`)

Declared output nodes:

- `#summary` (span)
- `#members` (div)
- `#status` (p) role=status

Private local list initialized with one fictional named preset; each Add trims alias, rejects empty or case-insensitive duplicate, appends name/role. Remove pushes full entry to history and deletes by identity. Undo checks removed alias against current entries; duplicate replacement blocks restoration without popping history. Successful restoration appends rather than original position. Exact original runtime embeds franchise character label; held from strict package. No actual people, club membership, account, access control or event contact.

Trim/case-insensitive duplicate check. Add does not clear input. Failed add/undo status remains after later successes because draw does not clear it. Undo history is removal-only, not additions. Existing explicit JSON roster export would include current entries, no file created in review. Source-gallery-only due named runtime.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
