# Winter Journal: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set title Paper record, body Small note. Add 1 ENTRIES. Click Edit existing; field loaded and button Save edit. Set title Revised record, Save edit; still1. Remove →0 and Undo →1, same revised title. No real personal journal or exported file.

## Exact native interaction walkthrough

1. Fill `#title` to `Paper record`. Expect `#summary` text = `0 ENTRIES`.
2. Fill `#body` to `Small note.`. Expect `#summary` text = `0 ENTRIES`.
3. Click `#save`. Expect `#summary` text = `1 ENTRIES`; `#notes .card h3` text = `Paper record`.
4. Click `#notes .card button:first-of-type`. Expect `#save` text = `Save edit`.
5. Fill `#title` to `Revised record`. Expect `#save` text = `Save edit`.
6. Click `#save`. Expect `#summary` text = `1 ENTRIES`; `#notes .card h3` text = `Revised record`; `#save` text = `Add entry`.
7. Click `#notes .card button:nth-of-type(2)`. Expect `#summary` text = `0 ENTRIES`.
8. Click `#undo`. Expect `#summary` text = `1 ENTRIES`; `#notes .card h3` text = `Revised record`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank date/title/body rejected. Save does not clear fields. Remove other entry while editing retains editing; remove same clears flag/label, not fields. Undo restores removed entry without changing current edit selection. Duplicate text/date allowed, stable ID increments and never reused, export all sorted entries existing local JSON only. No export executed.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
