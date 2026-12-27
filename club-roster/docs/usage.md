# Club Roster: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Replace input with neutral Paper alias and Add; 2 ALIASES. Remove newly added row, count1. Add same neutral alias again; Undo is blocked due duplicate and preserves count/history. Remove that row, Undo restores latest neutral alias. No character names used in new fixture; no export.

## Exact native interaction walkthrough

1. Fill `#name` to `Paper alias`. Expect `#summary` text = `1 ALIASES`.
2. Click `#add`. Expect `#summary` text = `2 ALIASES`.
3. Click `#members .card:last-child button`. Expect `#summary` text = `1 ALIASES`; `#undo` disabled = `False`.
4. Click `#add`. Expect `#summary` text = `2 ALIASES`.
5. Click `#undo`. Expect `#summary` text = `2 ALIASES`; `#status` text = `Cannot restore duplicate alias.`.
6. Click `#members .card:last-child button`. Expect `#summary` text = `1 ALIASES`.
7. Click `#undo`. Expect `#summary` text = `2 ALIASES`; `#members .card:last-child h3` text = `Paper alias`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Trim/case-insensitive duplicate check. Add does not clear input. Failed add/undo status remains after later successes because draw does not clear it. Undo history is removal-only, not additions. Existing explicit JSON roster export would include current entries, no file created in review. Source-gallery-only due named runtime.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
