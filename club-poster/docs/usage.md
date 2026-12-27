# Club Poster: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Enter neutral Paper club, pick Left. Title and date x24, anchor start. Right x276, anchor end. Clear title: summary remains CLUB POSTER. No download performed.

## Exact native interaction walkthrough

1. Fill `#name` to `Paper club`. Expect `#title` text = `Paper club`.
2. Select `#align` to `start`. Expect `#title` attribute = `24`; `#date` attribute = `start`.
3. Select `#align` to `end`. Expect `#title` attribute = `276`; `#date` attribute = `end`.
4. Fill `#name` to ``. Expect `#title` text = ``; `#summary` text = `CLUB POSTER`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Date output native ISO text, no date/time conversion or real schedule. Blank title/date copied as empty; no validation. Native max length limits text editing, not layout fit. Color affects background only. Existing SVG download would serialize original host geometry/text, not raster art, no actual export here.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
