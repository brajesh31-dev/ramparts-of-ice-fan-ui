# Winter Memory: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click card1 and card4 →1/4 pairs · 1 attempts. Click card2 and3 mismatch, all8 disabled; Hide mismatch leaves matching pair disabled. Reset clears. Unlike single revealed card, Hide mismatch only enabled on complete mismatch.

## Exact native interaction walkthrough

1. Click `#board button:first-child`. Expect `#hide` disabled = `True`; `#board button:first-child` disabled = `True`.
2. Click `#board button:nth-child(4)`. Expect `#result` text = `1/4 pairs · 1 attempts`; `#hide` disabled = `True`.
3. Click `#board button:nth-child(2)`. Expect `#hide` disabled = `True`.
4. Click `#board button:nth-child(3)`. Expect `#hide` disabled = `False`; `#board button:disabled` count = `8`.
5. Click `#hide`. Expect `#result` text = `1/4 pairs · 2 attempts`; `#board button:disabled` count = `2`.
6. Click `#reset`. Expect `#result` text = `0/4 pairs · 0 attempts`; `#board button:disabled` count = `0`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw callback guards open length and existing matched index in addition to native disabled. Mismatch cannot self-clear automatically. Single reveal cannot hide via disabled Hide; select second or Restart. Attempt count not individual clicks. No actual cognitive assessment, scores or export.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
