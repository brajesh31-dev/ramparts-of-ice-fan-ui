# Library Browser: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Select first visible title to show detail. Filter Study, sort Pages →Algebra notes first. Enter unmatched query,0 BOOKS; previous selected detail retained. Clear resets all five and Select a book. No real borrowing.

## Exact native interaction walkthrough

1. Click `#books button:first-child`. Expect `#detail` text = `Algebra notes · Study shelf · 40 pages`.
2. Select `#shelf` to `Study`. Expect `#summary` text = `2 BOOKS`.
3. Select `#order` to `pages`. Expect `#books button:first-child` text = `Algebra notes`.
4. Fill `#query` to `unmatched`. Expect `#summary` text = `0 BOOKS`; `#detail` text = `Algebra notes · Study shelf · 40 pages`.
5. Click `#clear`. Expect `#summary` text = `5 BOOKS`; `#detail` text = `Select a book.`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Search no trim, no category/page matching. Selected detail can refer to title no longer visible; Clear explicitly resets it. No sorting of underlying dataset, editing, tracking or export. Fictional titles/page counts only.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
