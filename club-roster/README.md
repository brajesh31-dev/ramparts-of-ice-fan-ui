# Club Roster

![Original fan-inspired decorative folio illustration](assets/club-roster.webp)

Manage fictional club member aliases with unique names and selected roles, reject duplicate aliases and undo a removal.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private local list initialized with one fictional named preset; each Add trims alias, rejects empty or case-insensitive duplicate, appends name/role. Remove pushes full entry to history and deletes by identity. Undo checks removed alias against current entries; duplicate replacement blocks restoration without popping history. Successful restoration appends rather than original position. Exact original runtime embeds franchise character label; held from strict package. No actual people, club membership, account, access control or event contact.

## Worked interaction

Replace input with neutral Paper alias and Add; 2 ALIASES. Remove newly added row, count1. Add same neutral alias again; Undo is blocked due duplicate and preserves count/history. Remove that row, Undo restores latest neutral alias. No character names used in new fixture; no export.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](club-roster.js), [stylesheet](club-roster.css) and its source illustration path. This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ramparts-club-roster@0.1.0`. This component is held from the strict code-only v0.1.0 candidate because original JS contains named franchise characters. Existing illustrated source remains unchanged; no new package is offered. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; no publication asserted.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.
