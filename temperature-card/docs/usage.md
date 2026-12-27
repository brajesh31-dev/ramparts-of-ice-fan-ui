# Temperature Card: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set fictitious model value20 on C slider:20.0°C · 68.0°F. Switch button changes slider to68 with F selected and same displayed pair. Switch again restores20 C. Direct select F reinterprets current20 as F, not preserved conversion. This is toy arithmetic not measured temperature.

## Exact native interaction walkthrough

1. Fill `#value` to `20`. Expect `#result` text = `20.0°C · 68.0°F`.
2. Click `#switch`. Expect `#result` text = `20.0°C · 68.0°F`; `#unit` value = `F`; `#value` value = `68`.
3. Click `#switch`. Expect `#result` text = `20.0°C · 68.0°F`; `#unit` value = `C`; `#value` value = `20`.
4. Select `#unit` to `F`. Expect `#result` text = `-6.7°C · 20.0°F`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native range boundaries differ by selected unit; Switch uses exact calculation and sets step any before value. Direct select can clamp an old number as bounds change; read actual field not prior value. Text one-decimal rounded; fill visual clamps model proportion. No health guidance, weather forecast, temperature calibration or download.

This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
