# Locker Kit: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default selected item already present; click other empty slot, count2 and duplicate status. Select Pencil case and click second slot →3. Clear →0; Undo restores3. Undo again returns2. No real locker activity.

## Exact native interaction walkthrough

1. Click `#locker button:nth-child(2)`. Expect `#summary` text = `2/6 FILLED`; `#status` text = `Item already in another slot.`.
2. Select `#item` to `Pencil case`. Expect `#summary` text = `2/6 FILLED`.
3. Click `#locker button:nth-child(2)`. Expect `#summary` text = `3/6 FILLED`; `#status` text = `Item already in another slot.`.
4. Click `#reset`. Expect `#summary` text = `0/6 FILLED`.
5. Click `#undo`. Expect `#summary` text = `3/6 FILLED`.
6. Click `#undo`. Expect `#summary` text = `2/6 FILLED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selection alone not edit. Remove option native empty string clears targeted slot, including occupied; identical assignment performs no history. Clear records snapshot even empty. Undo restores slots not selector. No real inventory, locker opening, access control or export.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
