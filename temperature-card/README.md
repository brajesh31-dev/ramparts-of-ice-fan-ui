# Temperature Card

![Original fan-inspired decorative folio illustration](assets/temperature-card.webp)

Convert a chosen illustrative Celsius or Fahrenheit value using exact arithmetic and update the model thermometer; not a real weather reading.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native slider and selected C/F unit drive a fictional arithmetic display, one-decimal formatting and decorative SVG fill normalized to a fixed model range. Switch converts current numeric value and updates native bounds to preserve represented value. Changing unit select alone updates bounds and reinterprets existing number rather than converts. Default0 Celsius shows0.0°C · 32.0°F. No actual sensor, health, medical, weather, safety, calibration or science guidance.

## Worked interaction

Set fictitious model value20 on C slider:20.0°C · 68.0°F. Switch button changes slider to68 with F selected and same displayed pair. Switch again restores20 C. Direct select F reinterprets current20 as F, not preserved conversion. This is toy arithmetic not measured temperature.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](temperature-card.js), [stylesheet](temperature-card.css) and its source illustration path. This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ramparts-temperature-card@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/temperature-card-v0.1.0/brajesh31-dev-ramparts-temperature-card-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
