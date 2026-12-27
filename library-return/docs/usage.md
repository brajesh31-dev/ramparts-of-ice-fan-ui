# Library Return: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default fictional date2026-12-23 and7 days gives2026-12-30. Toggle renewal →2027-01-06 and14 MODEL DAYS. Clear date →error, previous due remains. Set neutral model date2026-12-24 restores date output. No exported file or real loan.

## Exact native interaction walkthrough

1. Click `#renew`. Expect `#due` text = `2027-01-06`; `#summary` text = `14 MODEL DAYS`.
2. Fill `#date` to ``. Expect `#status` text = `Choose a date.`; `#due` text = `2027-01-06`.
3. Fill `#date` to `2026-12-24`. Expect `#due` text = `2027-01-07`; `#status` text = `Choose a date.`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

UTC midnight and setUTCDate arithmetic, not local timezone/DST. Renewal exactly plus7, not repeated real transactions. Save redraw validates date then requests existing local JSON; no export performed. This is fictional arithmetic only, not actual time-sensitive appointment or deadlines.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
