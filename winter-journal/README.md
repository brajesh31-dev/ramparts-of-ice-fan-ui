# Winter Journal

![Original fan-inspired decorative folio illustration](assets/winter-journal.webp)

Create and edit fictional journal entries, remove and restore them, then export a local structured record. The session is not shared or stored online.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Local entries start empty; stable increasing ID, native date, trimmed title/body, sorted display/export by date then ID. Edit sets editing ID and loads existing fields into controls, changes Add label to Save edit. Valid Save edit mutates existing object, clears editing flag, otherwise appends new ID. Remove pushes object history, clears editing if same ID. Undo re-adds latest removed record only, not edits/additions. No actual diary, personal records or sharing.

## Worked interaction

Set title Paper record, body Small note. Add 1 ENTRIES. Click Edit existing; field loaded and button Save edit. Set title Revised record, Save edit; still1. Remove →0 and Undo →1, same revised title. No real personal journal or exported file.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](winter-journal.js), [stylesheet](winter-journal.css) and its source illustration path. This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ramparts-winter-journal@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/winter-journal-v0.1.0/brajesh31-dev-ramparts-winter-journal-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
