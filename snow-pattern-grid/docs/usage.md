# Snow Pattern Grid: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Fill cells1,4,5,10,11,16: row totals2,1,2,1; columns2,1,1,2, result All clues match! Undo removes latest fill and mismatch. Clear returns0. No actual snow or real-world inference.

## Exact native interaction walkthrough

1. Click `#grid button:nth-of-type(1)`. Expect `#summary` text = `1 FILLED`.
2. Click `#grid button:nth-of-type(4)`. Expect `#summary` text = `2 FILLED`.
3. Click `#grid button:nth-of-type(5)`. Expect `#summary` text = `3 FILLED`.
4. Click `#grid button:nth-of-type(10)`. Expect `#summary` text = `4 FILLED`.
5. Click `#grid button:nth-of-type(11)`. Expect `#summary` text = `5 FILLED`.
6. Click `#grid button:nth-of-type(16)`. Expect `#summary` text = `6 FILLED`; `#result` text = `All clues match!`.
7. Click `#undo`. Expect `#summary` text = `5 FILLED`; `#result` text = `Match row and column totals`.
8. Click `#clear`. Expect `#summary` text = `0 FILLED`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Completion remains editable; only sums checked, not uniqueness or specific solution. Every toggle pushes snapshot, clear drops history. Native disabled Undo guards empty, raw callback assumes enabled. No actual terrain, weather, science, export or navigation.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
