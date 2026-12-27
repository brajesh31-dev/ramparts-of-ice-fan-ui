# Club Roster: actual DOM state and data contract

[Implementation](../club-roster.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#name` | input; maxlength=30 | read trimmed fictional alias on Add |
| `#role` | select; no declared attributes | read selected decorative role |
| `#add` | button; no declared attributes | click: append if unique |
| `#undo` | button; no declared attributes | click: restore removal if nonduplicate |
| `#save` | button; no declared attributes | click: existing local JSON request |

- `#role`: Reader (`Reader`), Artist (`Artist`), Organizer (`Organizer`)

## Declared outputs

- `#summary` (span)
- `#members` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private local list initialized with one fictional named preset; each Add trims alias, rejects empty or case-insensitive duplicate, appends name/role. Remove pushes full entry to history and deletes by identity. Undo checks removed alias against current entries; duplicate replacement blocks restoration without popping history. Successful restoration appends rather than original position. Exact original runtime embeds franchise character label; held from strict package. No actual people, club membership, account, access control or event contact.

## Edge behavior

Trim/case-insensitive duplicate check. Add does not clear input. Failed add/undo status remains after later successes because draw does not clear it. Undo history is removal-only, not additions. Existing explicit JSON roster export would include current entries, no file created in review. Source-gallery-only due named runtime.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
