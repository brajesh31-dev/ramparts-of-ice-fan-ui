# School Note: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set title Paper club, message Paper note. count11. Set size22 and align center, count unchanged. Enter two lines Paper and Card count10. Clear message count0. No download performed.

## Exact native interaction walkthrough

1. Fill `#title` to `Paper club`. Expect `#heading` text = `Paper club`.
2. Fill `#message` to `Paper note.`. Expect `#summary` text = `11 CHARACTERS`.
3. Fill `#size` to `22`. Expect `#summary` text = `11 CHARACTERS`.
4. Select `#align` to `center`. Expect `#summary` text = `11 CHARACTERS`.
5. Fill `#message` to `Paper
Card`. Expect `#summary` text = `10 CHARACTERS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native maxlength limits ordinary editing, but count uses UTF-16 units. Title excluded; blank body still preview. Size displayed CSS px not actual printing dimension or guarantee legibility. Export request local plain-text only; not executed. No sensitive student names.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
