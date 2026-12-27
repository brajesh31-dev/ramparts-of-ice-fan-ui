# Snowy Route Map: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default fictional Gate/Classroom →Gate → Hall → Classroom ·2 hops. Toggle closure, local toy display changes to Gate → Library → Club → Classroom ·3 hops. Choose endpoint Gate (same as from), zero hops. These labels are not an actual school map or route.

## Exact native interaction walkthrough

1. Click `#closed`. Expect `#route` text = `Gate → Library → Club → Classroom · 3 hops`.
2. Select `#to` to `Gate`. Expect `#route` text = `Gate · 0 hops`.
3. Click `#closed`. Expect `#route` text = `Gate · 0 hops`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

This graph holds only five fictional labels with no real-world coordinates, distance, obstacle data or travel implications. Closure is a local edge flag, not actual availability. Same endpoint returns zero steps. Existing toy output only, no guidance, targeting, export or external data.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
